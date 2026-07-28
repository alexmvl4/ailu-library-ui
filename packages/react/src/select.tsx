import * as React from 'react';
import { cn } from './cn';

/** Caret hacia abajo del combobox (SVG inline, sin dependencias). */
const ChevronDownIcon = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /**
   * Icono opcional de la opción. Acepta cualquier nodo: un icono de librería
   * (`react-icons`, `lucide-react`…), un SVG propio o un emoji.
   */
  icon?: React.ReactNode;
  /** Color del icono (cualquier valor CSS de color). Por defecto hereda el texto. */
  iconColor?: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  isDisabled?: boolean;
  /** @deprecated Usa `isDisabled`. Se mantiene por retrocompatibilidad. */
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Selecciona…',
  isDisabled,
  disabled: disabledProp,
  className,
  ...props
}: SelectProps) {
  // `disabled` queda como alias retrocompatible; `isDisabled` es la prop
  // canónica de la librería.
  const disabled = isDisabled ?? disabledProp;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? '');
  const current = isControlled ? value : internal;
  const [open, setOpen] = React.useState(false);
  // `mounted` mantiene la lista en el DOM durante la animación de salida.
  const [mounted, setMounted] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const listId = React.useId();

  const close = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  /**
   * Animación "blend" (técnica FLIP, misma que el DatePicker): la lista
   * morfea desde/hacia el borde inferior del trigger con transform + opacity.
   */
  React.useLayoutEffect(() => {
    const list = listRef.current;
    const trigger = triggerRef.current;
    if (!mounted || !list || !trigger) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const t = trigger.getBoundingClientRect();
    const p = list.getBoundingClientRect();
    const sx = t.width / Math.max(p.width, 1);

    const frames: Keyframe[] = [
      { transform: `scale(${sx}, 0.02)`, opacity: 0 },
      { transform: 'scale(1, 1)', opacity: 1 },
    ];
    const options: KeyframeAnimationOptions = {
      duration: prefersReduced ? 0 : 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both',
    };

    list.style.transformOrigin = 'top center';

    if (open) {
      list.animate(frames, options);
    } else {
      const anim = list.animate([...frames].reverse(), options);
      anim.onfinish = () => setMounted(false);
      anim.oncancel = () => setMounted(false);
    }
  }, [open, mounted]);

  const selected = options.find((o) => o.value === current);
  const optionId = (i: number) => `${listId}-option-${i}`;
  const activeOptionId =
    open && options[active] && !options[active]?.disabled
      ? optionId(active)
      : undefined;

  const commit = (v: string) => {
    if (!isControlled) setInternal(v);
    onValueChange?.(v);
    close();
  };

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActive((a) => Math.min(a + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) {
        const opt = options[active];
        if (opt && !opt.disabled) commit(opt.value);
      } else setOpen(true);
    } else if (e.key === 'Escape') {
      close();
    }
  };

  return (
    <div ref={rootRef} className={cn('relative w-56', className)}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-activedescendant={activeOptionId}
        data-open={open || undefined}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className="flex h-10 w-full items-center justify-between rounded-2xl border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      >
        <span className={cn('flex items-center gap-2', !selected && 'text-muted-foreground')}>
          {selected?.icon ? (
            <span aria-hidden="true" className="flex items-center" style={{ color: selected.iconColor }}>
              {selected.icon}
            </span>
          ) : null}
          {selected ? selected.label : placeholder}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'ml-2 flex items-center text-muted-foreground transition-transform',
            open && 'rotate-180',
          )}
        >
          {ChevronDownIcon}
        </span>
      </button>
      {mounted ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-border bg-card py-1 shadow-lg will-change-transform"
        >
          {options.map((opt, i) => {
            const isSelected = opt.value === current;
            return (
              <li
                key={opt.value}
                id={optionId(i)}
                role="option"
                aria-selected={isSelected}
                aria-disabled={opt.disabled}
                onMouseEnter={() => setActive(i)}
                onClick={() => !opt.disabled && commit(opt.value)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm',
                  opt.disabled && 'cursor-not-allowed opacity-50',
                  i === active && !opt.disabled && 'bg-muted',
                  isSelected ? 'text-primary' : 'text-foreground',
                )}
              >
                <span className="flex items-center gap-2">
                  {opt.icon ? (
                    <span aria-hidden="true" className="flex items-center" style={{ color: opt.iconColor }}>
                      {opt.icon}
                    </span>
                  ) : null}
                  {opt.label}
                </span>
                {isSelected ? <span aria-hidden="true">✓</span> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
