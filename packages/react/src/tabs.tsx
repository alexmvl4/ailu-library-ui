import * as React from 'react';
import { cn } from './cn';

interface TabsContextValue {
  value: string;
  setValue: (v: string) => void;
  baseId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error('Tabs components must be used within <Tabs>');
  return ctx;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (v: string) => void;
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  className,
  children,
  ...props
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const baseId = React.useId();
  const current = value ?? internal;
  const setValue = (v: string) => {
    if (value === undefined) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <TabsContext.Provider value={{ value: current, setValue, baseId }}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { value } = useTabs();
  const listRef = React.useRef<HTMLDivElement>(null);
  const [rect, setRect] = React.useState<{ left: number; width: number } | null>(
    null,
  );
  // La primera medición se aplica sin transición: el indicador debe aparecer ya
  // colocado, no deslizándose desde el borde izquierdo al montar.
  const firstPaint = React.useRef(true);

  React.useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const active = list.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]',
      );
      if (active) setRect({ left: active.offsetLeft, width: active.offsetWidth });
    };
    measure();

    // Reflow del contenedor (resize, fuentes que cargan tarde): sin esto el
    // indicador quedaría desalineado respecto a la pestaña activa.
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [value]);

  React.useEffect(() => {
    if (rect) firstPaint.current = false;
  }, [rect]);

  return (
    <div
      ref={listRef}
      role="tablist"
      className={cn(
        'relative inline-flex items-center gap-1 rounded-lg bg-muted p-1',
        className,
      )}
      {...props}
    >
      {rect ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-1 bottom-1 left-0 rounded-md bg-background shadow-sm',
            !firstPaint.current &&
              '[transition:transform_260ms_cubic-bezier(0.22,1,0.36,1),width_260ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          )}
          style={{
            transform: `translateX(${rect.left}px)`,
            width: `${rect.width}px`,
          }}
        />
      ) : null}
      {children}
    </div>
  );
}

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({ value, className, ...props }: TabsTriggerProps) {
  const { value: current, setValue, baseId } = useTabs();
  const active = current === value;

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const list = e.currentTarget.parentElement;
    if (!list) return;
    const tabs = Array.from(
      list.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
    );
    const idx = tabs.indexOf(e.currentTarget);
    const next =
      e.key === 'ArrowRight'
        ? tabs[(idx + 1) % tabs.length]
        : tabs[(idx - 1 + tabs.length) % tabs.length];
    next?.focus();
    next?.click();
  };

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={active}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={active ? 0 : -1}
      onClick={() => setValue(value)}
      onKeyDown={onKeyDown}
      // `relative z-10`: el fondo activo lo pinta el indicador de TabsList, que
      // va detrás; sin esto el texto quedaría tapado.
      className={cn(
        'relative z-10 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({ value, className, ...props }: TabsContentProps) {
  const { value: current, baseId } = useTabs();
  const ref = React.useRef<HTMLDivElement>(null);
  const active = current === value;

  /**
   * Entrada del panel con la misma curva que el Select. Sin animación de
   * salida: el panel anterior desaparece de inmediato porque los dos no pueden
   * ocupar el mismo hueco del layout a la vez.
   */
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!active || !el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    el.animate(
      [
        { opacity: 0, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: prefersReduced ? 0 : 260,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    );
  }, [active, value]);

  if (!active) return null;

  return (
    <div
      ref={ref}
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      tabIndex={0}
      className={cn(
        'mt-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      {...props}
    />
  );
}
