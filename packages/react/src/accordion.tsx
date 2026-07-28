import * as React from 'react';
import { cn } from './cn';

interface AccordionContextValue {
  openItems: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const ItemContext = React.createContext<{ value: string; open: boolean } | null>(
  null,
);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'single' | 'multiple';
  defaultValue?: string[];
}

export function Accordion({
  type = 'single',
  defaultValue = [],
  className,
  children,
  ...props
}: AccordionProps) {
  const [openItems, setOpenItems] = React.useState<string[]>(defaultValue);
  const toggle = (value: string) => {
    setOpenItems((prev) => {
      const isOpen = prev.includes(value);
      if (type === 'single') return isOpen ? [] : [value];
      return isOpen ? prev.filter((v) => v !== value) : [...prev, value];
    });
  };
  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div
        className={cn('divide-y divide-border rounded-lg border border-border', className)}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const open = !!ctx?.openItems.includes(value);
  return (
    <ItemContext.Provider value={{ value, open }}>
      <div className={cn('px-4', className)} {...props}>
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(AccordionContext);
  const item = React.useContext(ItemContext);
  if (!ctx || !item) return null;
  return (
    <h3>
      <button
        type="button"
        aria-expanded={item.open}
        onClick={() => ctx.toggle(item.value)}
        className={cn(
          'flex w-full items-center justify-between py-4 text-left text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className={cn(
            'ml-2 shrink-0 transition-transform',
            item.open && 'rotate-180',
          )}
        >
          ▾
        </span>
      </button>
    </h3>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const item = React.useContext(ItemContext);
  const open = !!item?.open;
  // `mounted` mantiene el contenido en el DOM durante la animación de salida.
  const [mounted, setMounted] = React.useState(open);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  /**
   * Animación "blend" con la misma curva y duración que el Select. A diferencia
   * de aquél —que flota absoluto y puede escalar—, aquí el contenido está en
   * flujo: se anima `height` para que el resto del acordeón se reacomode en vez
   * de saltar de golpe.
   */
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!mounted || !el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const height = `${el.scrollHeight}px`;
    const frames: Keyframe[] = [
      { height: '0px', opacity: 0, transform: 'translateY(-4px)' },
      { height, opacity: 1, transform: 'translateY(0)' },
    ];
    const options: KeyframeAnimationOptions = {
      duration: prefersReduced ? 0 : 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both',
    };

    if (open) {
      const anim = el.animate(frames, options);
      // Suelta la altura fija al terminar: si el contenido cambia de tamaño
      // después, debe poder crecer solo.
      anim.onfinish = () => anim.cancel();
    } else {
      const anim = el.animate([...frames].reverse(), options);
      anim.onfinish = () => setMounted(false);
      anim.oncancel = () => setMounted(false);
    }
  }, [open, mounted]);

  if (!mounted) return null;

  // El padding vive en el hijo: en el contenedor haría que a `height: 0` el
  // bloque siguiera ocupando alto y la animación arrancara con un salto.
  return (
    <div ref={ref} className="overflow-hidden">
      <div
        className={cn('pb-4 text-sm text-muted-foreground', className)}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
