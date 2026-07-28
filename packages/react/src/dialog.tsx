import * as React from 'react';
import { cn } from './cn';

interface DialogContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  titleId: string;
}

const DialogContext = React.createContext<DialogContextValue | null>(null);

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (v: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const titleId = React.useId();
  const setOpen = (v: boolean) => {
    if (!isControlled) setInternal(v);
    onOpenChange?.(v);
  };
  return (
    <DialogContext.Provider value={{ open: current, setOpen, titleId }}>
      {children}
    </DialogContext.Provider>
  );
}

function useDialog() {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error('Dialog subcomponents must be used within <Dialog>');
  return ctx;
}

export interface DialogTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function DialogTrigger({
  className,
  onClick,
  asChild,
  children,
  ...props
}: DialogTriggerProps) {
  const { setOpen } = useDialog();
  const handle = (e: React.MouseEvent<HTMLElement>) => {
    onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    setOpen(true);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: React.MouseEventHandler }>, {
      onClick: handle,
    });
  }
  return (
    <button type="button" onClick={handle} className={className} {...props}>
      {children}
    </button>
  );
}

export function DialogContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open, setOpen, titleId } = useDialog();
  const ref = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  // `mounted` mantiene el diálogo en el DOM durante la animación de salida.
  const [mounted, setMounted] = React.useState(open);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  /**
   * Misma curva y duración que el Select. El panel escala desde el centro
   * mientras el velo hace fundido: son dos animaciones separadas porque el velo
   * no debe escalar con él.
   */
  React.useLayoutEffect(() => {
    const panel = ref.current;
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
      { opacity: 0, transform: 'scale(0.96) translateY(8px)' },
      { opacity: 1, transform: 'scale(1) translateY(0)' },
    ];
    const overlayFrames: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];

    // La animación anterior queda viva por su `fill: 'both'`; sin cancelarla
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
  }, [open, mounted]);

  React.useEffect(() => {
    if (!open) return;
    const node = ref.current;
    const getFocusable = () =>
      node
        ? Array.from(
            node.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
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
      const activeEl = document.activeElement;
      if (e.shiftKey) {
        if (activeEl === first || activeEl === node) {
          e.preventDefault();
          last.focus();
        }
      } else if (activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.activeElement as HTMLElement | null;
    const focusables = getFocusable();
    (focusables[0] ?? node)?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      prev?.focus();
    };
    // `mounted` es necesario: en la primera apertura el nodo aún no está en el
    // DOM cuando `open` cambia, así que sin esto el foco inicial no se aplica.
  }, [open, mounted, setOpen]);

  if (!mounted) return null;

  return (
    // `pointer-events-none` al cerrar: durante la salida el diálogo sigue
    // visible y sin esto seguiría interceptando clics ya destinados a la página.
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        !open && 'pointer-events-none',
      )}
    >
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'relative z-10 w-full max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg focus-visible:outline-none',
          className,
        )}
        {...props}
      >
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-4 flex flex-col gap-1', className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useDialog();
  return (
    <h2
      id={titleId}
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)} {...props} />
  );
}

export function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-6 flex justify-end gap-2', className)}
      {...props}
    />
  );
}

export interface DialogCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function DialogClose({
  className,
  onClick,
  asChild,
  children,
  ...props
}: DialogCloseProps) {
  const { setOpen } = useDialog();
  const handle = (e: React.MouseEvent<HTMLElement>) => {
    onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    setOpen(false);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: React.MouseEventHandler }>, {
      onClick: handle,
    });
  }
  return (
    <button type="button" onClick={handle} className={className} {...props}>
      {children}
    </button>
  );
}
