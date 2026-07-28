import * as React from 'react';
import { cn } from './cn';

export type DrawerPlacement = 'top' | 'bottom' | 'left' | 'right';
export type DrawerBackdropVariant = 'opaque' | 'blur' | 'transparent';

interface DrawerContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  titleId: string;
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

function useDrawer() {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) throw new Error('Drawer subcomponents must be used within <Drawer>');
  return ctx;
}

export interface DrawerProps {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

/** Panel deslizante anclado a un borde de la pantalla. */
export function Drawer({
  isOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: DrawerProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isControlled = isOpen !== undefined;
  const open = isControlled ? isOpen : internal;
  const titleId = React.useId();
  const setOpen = (v: boolean) => {
    if (!isControlled) setInternal(v);
    onOpenChange?.(v);
  };
  return (
    <DrawerContext.Provider value={{ open, setOpen, titleId }}>
      {children}
    </DrawerContext.Provider>
  );
}

export interface DrawerTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function DrawerTrigger({
  className,
  onClick,
  asChild,
  children,
  ...props
}: DrawerTriggerProps) {
  const { setOpen } = useDrawer();
  const handle = (e: React.MouseEvent<HTMLElement>) => {
    onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    setOpen(true);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{ onClick?: React.MouseEventHandler }>,
      { onClick: handle },
    );
  }
  return (
    <button type="button" onClick={handle} className={className} {...props}>
      {children}
    </button>
  );
}

export interface DrawerContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  placement?: DrawerPlacement;
  /** Estilo del velo de fondo. */
  backdrop?: DrawerBackdropVariant;
  /** Permite cerrar pulsando el velo. */
  isDismissable?: boolean;
  /** Desactiva el cierre con Escape. */
  isKeyboardDismissDisabled?: boolean;
}

const placements: Record<DrawerPlacement, string> = {
  top: 'drawer--top inset-x-0 top-0 max-h-[85vh] w-full rounded-b-2xl border-b',
  bottom:
    'drawer--bottom inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-2xl border-t',
  left: 'drawer--left inset-y-0 left-0 h-full w-full max-w-sm rounded-r-2xl border-r',
  right:
    'drawer--right inset-y-0 right-0 h-full w-full max-w-sm rounded-l-2xl border-l',
};

/** Desplazamiento de entrada según el borde de anclaje. */
const offsets: Record<DrawerPlacement, string> = {
  top: 'translateY(-100%)',
  bottom: 'translateY(100%)',
  left: 'translateX(-100%)',
  right: 'translateX(100%)',
};

export function DrawerContent({
  className,
  placement = 'bottom',
  backdrop = 'opaque',
  isDismissable = true,
  isKeyboardDismissDisabled = false,
  children,
  ...props
}: DrawerContentProps) {
  const { open, setOpen, titleId } = useDrawer();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  // `mounted` mantiene el panel en el DOM durante la animación de salida.
  const [mounted, setMounted] = React.useState(open);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  /** Misma curva y duración que Dialog: el panel entra desde su borde. */
  React.useLayoutEffect(() => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!mounted || !panel || !overlay) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const options: KeyframeAnimationOptions = {
      duration: prefersReduced ? 0 : 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both',
    };
    const panelFrames: Keyframe[] = [
      { transform: offsets[placement] },
      { transform: 'translate(0, 0)' },
    ];
    const overlayFrames: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];

    // La animación anterior sigue viva por su `fill: 'both'`; sin cancelarla
    // compite con la nueva y la salida arranca con un tirón.
    panel.getAnimations().forEach((a) => a.cancel());
    overlay.getAnimations().forEach((a) => a.cancel());

    if (open) {
      panel.animate(panelFrames, options);
      overlay.animate(overlayFrames, options);
    } else {
      overlay.animate([...overlayFrames].reverse(), options);
      const anim = panel.animate([...panelFrames].reverse(), options);
      anim.onfinish = () => setMounted(false);
      anim.oncancel = () => setMounted(false);
    }
  }, [open, mounted, placement]);

  /** Foco atrapado dentro del panel mientras está abierto. */
  React.useEffect(() => {
    if (!open) return;
    const node = panelRef.current;
    const getFocusable = () =>
      node
        ? Array.from(
            node.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isKeyboardDismissDisabled) {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) {
        e.preventDefault();
        node?.focus();
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === node) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.activeElement as HTMLElement | null;
    (getFocusable()[0] ?? node)?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      prev?.focus();
    };
    // `mounted` es necesario: en la primera apertura el nodo aún no está en el
    // DOM cuando `open` cambia, así que sin esto el foco inicial no se aplica.
  }, [open, mounted, setOpen, isKeyboardDismissDisabled]);

  if (!mounted) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50',
        // Durante la salida el panel sigue visible; sin esto seguiría
        // interceptando clics ya destinados a la página.
        !open && 'pointer-events-none',
      )}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        onClick={() => isDismissable && setOpen(false)}
        className={cn(
          'drawer__backdrop absolute inset-0',
          backdrop === 'opaque' && 'bg-foreground/40',
          backdrop === 'blur' && 'bg-foreground/30 backdrop-blur-sm',
          backdrop === 'transparent' && 'bg-transparent',
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-placement={placement}
        className={cn(
          'drawer absolute flex flex-col border-border bg-card p-6 text-card-foreground shadow-lg outline-none',
          placements[placement],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function DrawerHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-4 flex flex-col gap-1', className)} {...props} />;
}

export function DrawerTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useDrawer();
  return (
    <h2
      id={titleId}
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export function DrawerBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex-1 overflow-y-auto', className)} {...props} />;
}

export function DrawerFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mt-6 flex justify-end gap-2', className)} {...props} />;
}

export interface DrawerCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function DrawerClose({
  className,
  onClick,
  asChild,
  children,
  ...props
}: DrawerCloseProps) {
  const { setOpen } = useDrawer();
  const handle = (e: React.MouseEvent<HTMLElement>) => {
    onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    setOpen(false);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{ onClick?: React.MouseEventHandler }>,
      { onClick: handle },
    );
  }
  return (
    <button type="button" onClick={handle} className={className} {...props}>
      {children}
    </button>
  );
}
