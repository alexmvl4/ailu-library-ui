import * as React from 'react';
import { cn } from './cn';

interface MenuContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  menuId: string;
  rootRef: React.RefObject<HTMLDivElement>;
}

const MenuContext = React.createContext<MenuContextValue | null>(null);

function useMenu() {
  const ctx = React.useContext(MenuContext);
  if (!ctx) throw new Error('DropdownMenu subcomponents require <DropdownMenu>');
  return ctx;
}

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const menuId = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <MenuContext.Provider value={{ open, setOpen, menuId, rootRef }}>
      <div ref={rootRef} className="relative inline-block text-left">
        {children}
      </div>
    </MenuContext.Provider>
  );
}

export interface DropdownMenuTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function DropdownMenuTrigger({
  className,
  onClick,
  asChild,
  children,
  ...props
}: DropdownMenuTriggerProps) {
  const { open, setOpen, menuId } = useMenu();
  const shared = {
    'aria-haspopup': 'menu' as const,
    'aria-expanded': open,
    'aria-controls': menuId,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      onClick?.(e as React.MouseEvent<HTMLButtonElement>);
      setOpen(!open);
    },
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<Record<string, unknown>>, shared);
  }
  return (
    <button type="button" className={className} {...shared} {...props}>
      {children}
    </button>
  );
}

export interface DropdownMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'start' | 'end';
}

export function DropdownMenuContent({
  className,
  align = 'start',
  children,
  ...props
}: DropdownMenuContentProps) {
  const { open, menuId } = useMenu();
  const contentRef = React.useRef<HTMLDivElement>(null);
  // `mounted` mantiene el menú en el DOM durante la animación de salida.
  const [mounted, setMounted] = React.useState(open);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const first = contentRef.current?.querySelector<HTMLElement>(
      '[role="menuitem"]:not([disabled])',
    );
    first?.focus();
  }, [open]);

  /** Misma animación "blend" que el Select: el menú morfea desde el trigger. */
  React.useLayoutEffect(() => {
    const el = contentRef.current;
    if (!mounted || !el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const trigger = el.parentElement?.querySelector<HTMLElement>(
      '[aria-haspopup="menu"]',
    );
    const sx = trigger
      ? trigger.getBoundingClientRect().width /
        Math.max(el.getBoundingClientRect().width, 1)
      : 1;

    const frames: Keyframe[] = [
      { transform: `scale(${sx}, 0.02)`, opacity: 0 },
      { transform: 'scale(1, 1)', opacity: 1 },
    ];
    const options: KeyframeAnimationOptions = {
      duration: prefersReduced ? 0 : 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both',
    };

    el.style.transformOrigin = align === 'end' ? 'top right' : 'top left';

    if (open) {
      el.animate(frames, options);
    } else {
      const anim = el.animate([...frames].reverse(), options);
      anim.onfinish = () => setMounted(false);
      anim.oncancel = () => setMounted(false);
    }
  }, [open, mounted, align]);

  if (!mounted) return null;

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])'),
    );
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === 'ArrowDown'
        ? items[(idx + 1) % items.length]
        : items[(idx - 1 + items.length) % items.length];
    next?.focus();
  };

  return (
    <div
      ref={contentRef}
      id={menuId}
      role="menu"
      onKeyDown={onKeyDown}
      className={cn(
        'absolute z-50 mt-1 min-w-44 rounded-md border border-border bg-card p-1 shadow-lg will-change-transform',
        align === 'end' ? 'right-0' : 'left-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface DropdownMenuItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  destructive?: boolean;
}

export function DropdownMenuItem({
  className,
  destructive,
  onClick,
  ...props
}: DropdownMenuItemProps) {
  const { setOpen } = useMenu();
  return (
    <button
      type="button"
      role="menuitem"
      onClick={(e) => {
        onClick?.(e);
        setOpen(false);
      }}
      className={cn(
        'flex w-full items-center rounded-sm px-2 py-1.5 text-left text-sm transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
        destructive
          ? 'text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10'
          : 'text-foreground hover:bg-muted focus-visible:bg-muted',
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('px-2 py-1.5 text-xs font-semibold text-muted-foreground', className)}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      className={cn('my-1 h-px bg-border', className)}
      {...props}
    />
  );
}
