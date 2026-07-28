import * as React from 'react';
import { cn } from './cn';

/** Valor del DatePicker en formato ISO `YYYY-MM-DD`. */
export type DateValue = string;

export interface DatePickerProps {
  /** Valor controlado (`YYYY-MM-DD`). */
  value?: DateValue | null;
  /** Valor inicial en modo no controlado. */
  defaultValue?: DateValue | null;
  /** Se dispara al seleccionar una fecha. */
  onValueChange?: (value: DateValue | null) => void;
  /** Fecha mínima seleccionable (`YYYY-MM-DD`). */
  minValue?: DateValue;
  /** Fecha máxima seleccionable (`YYYY-MM-DD`). */
  maxValue?: DateValue;
  /** Deshabilita la selección y la apertura del calendario. */
  isDisabled?: boolean;
  /** @deprecated Usa `isDisabled`. Se mantiene por retrocompatibilidad. */
  disabled?: boolean;
  /** Marca el campo como inválido para estados de validación. */
  isInvalid?: boolean;
  /** Texto cuando no hay fecha seleccionada. */
  placeholder?: string;
  /** Etiqueta visible encima del campo. */
  label?: string;
  /** Nombre para el envío del formulario (input hidden). */
  name?: string;
  /** Locale usado para formatear la fecha mostrada. */
  locale?: string;
  /**
   * Icono del campo. Acepta cualquier nodo: un icono de librería
   * (`lucide-react`, `@iconify/react`…), un SVG propio o texto.
   * Si se omite, se usa el icono de calendario por defecto.
   */
  icon?: React.ReactNode;
  /** Icono del botón "mes anterior". Por defecto `‹`. */
  prevIcon?: React.ReactNode;
  /** Icono del botón "mes siguiente". Por defecto `›`. */
  nextIcon?: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

/** Icono de calendario por defecto (SVG inline, sin dependencias). */
const DefaultCalendarIcon = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

/** Caret hacia abajo para el selector de mes/año. */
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

const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function toISO(y: number, m: number, d: number): DateValue {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

function parseISO(value?: DateValue | null): { y: number; m: number; d: number } | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return { y: Number(match[1]), m: Number(match[2]) - 1, d: Number(match[3]) };
}

/** `YYYY-MM-DD` -> número comparable, para límites min/max. */
function isoRank(value?: DateValue | null): number | null {
  const parsed = parseISO(value);
  if (!parsed) return null;
  return parsed.y * 10000 + parsed.m * 100 + parsed.d;
}

/** Índice (0 = lunes) del primer día del mes. */
function firstWeekdayMondayBased(y: number, m: number): number {
  return (new Date(y, m, 1).getDay() + 6) % 7;
}

function daysInMonth(y: number, m: number): number {
  return new Date(y, m + 1, 0).getDate();
}

export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  minValue,
  maxValue,
  isDisabled,
  disabled: disabledProp,
  isInvalid,
  placeholder = 'Selecciona una fecha',
  label,
  name,
  locale = 'es-MX',
  icon,
  prevIcon,
  nextIcon,
  className,
  'aria-label': ariaLabel,
}: DatePickerProps) {
  // `disabled` queda como alias retrocompatible; `isDisabled` es la prop
  // canónica de la librería.
  const disabled = isDisabled ?? disabledProp;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<DateValue | null>(defaultValue ?? null);
  const current = isControlled ? value ?? null : internal;

  const [open, setOpen] = React.useState(false);
  // `mounted` mantiene el popover en el DOM mientras dura la animación de salida.
  const [mounted, setMounted] = React.useState(false);
  // Vista interna del popover: días, rejilla de meses o rejilla de años.
  const [picker, setPicker] = React.useState<'day' | 'month' | 'year'>('day');
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);
  const gridId = React.useId();
  const labelId = React.useId();

  const close = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      setPicker('day');
    }
  }, [open]);

  /**
   * Animación "blend" (inspirada en la librería Blendy): técnica FLIP.
   * Medimos la caja del campo (trigger) y la del popover, y morfeamos el
   * popover desde/hacia el campo con transform + opacity vía Web Animations API.
   */
  React.useLayoutEffect(() => {
    const pop = popoverRef.current;
    const trigger = triggerRef.current;
    if (!mounted || !pop || !trigger) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const t = trigger.getBoundingClientRect();
    const p = pop.getBoundingClientRect();
    // El popover ya está justo debajo del input. Anclamos el morph a su
    // borde superior y colapsamos en vertical, de modo que al cerrar se
    // retrae hasta el borde inferior del input (no hacia el centro).
    const sx = t.width / Math.max(p.width, 1);

    const collapsed = `scale(${sx}, 0.02)`;
    const expanded = 'scale(1, 1)';
    const frames: Keyframe[] = [
      { transform: collapsed, opacity: 0 },
      { transform: expanded, opacity: 1 },
    ];
    const options: KeyframeAnimationOptions = {
      duration: prefersReduced ? 0 : 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both',
    };

    pop.style.transformOrigin = 'top center';

    if (open) {
      pop.animate(frames, options);
    } else {
      const anim = pop.animate([...frames].reverse(), options);
      anim.onfinish = () => setMounted(false);
      anim.oncancel = () => setMounted(false);
    }
  }, [open, mounted]);

  const today = React.useMemo(() => {
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() };
  }, []);

  const selected = parseISO(current);
  const [view, setView] = React.useState(() => {
    const base = selected ?? today;
    return { y: base.y, m: base.m };
  });

  // Reposiciona el mes visible cuando cambia el valor controlado.
  React.useEffect(() => {
    const s = parseISO(current);
    if (s) setView({ y: s.y, m: s.m });
  }, [current]);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const minRank = isoRank(minValue);
  const maxRank = isoRank(maxValue);

  const isOutOfRange = (iso: DateValue): boolean => {
    const rank = isoRank(iso);
    if (rank == null) return false;
    if (minRank != null && rank < minRank) return true;
    if (maxRank != null && rank > maxRank) return true;
    return false;
  };

  const commit = (iso: DateValue) => {
    if (isOutOfRange(iso)) return;
    if (!isControlled) setInternal(iso);
    onValueChange?.(iso);
    close();
  };

  const shiftMonth = (delta: number) => {
    setView((v) => {
      const total = v.y * 12 + v.m + delta;
      return { y: Math.floor(total / 12), m: ((total % 12) + 12) % 12 };
    });
  };

  const displayValue = React.useMemo(() => {
    if (!selected) return '';
    try {
      return new Date(selected.y, selected.m, selected.d).toLocaleDateString(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return current ?? '';
    }
  }, [selected, current, locale]);

  // Opciones para los selectores de mes y año de la cabecera.
  const monthOptions = React.useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) => {
        let label: string;
        try {
          label = new Date(2000, m, 1).toLocaleDateString(locale, { month: 'long' });
        } catch {
          label = String(m + 1);
        }
        return { value: m, label: label.charAt(0).toUpperCase() + label.slice(1) };
      }),
    [locale],
  );

  // Ventana de 12 años (rejilla 3×4) centrada en el año visible.
  const yearWindow = React.useMemo(() => {
    const start = view.y - (((view.y % 12) + 12) % 12);
    return Array.from({ length: 12 }, (_, i) => start + i);
  }, [view.y]);

  const leading = firstWeekdayMondayBased(view.y, view.m);
  const total = daysInMonth(view.y, view.m);
  const cells: Array<number | null> = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];

  return (
    <div ref={rootRef} className={cn('relative flex w-64 flex-col gap-1', className)}>
      {label ? (
        <span id={labelId} className="text-sm font-medium text-foreground">
          {label}
        </span>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel ?? 'Selecciona una fecha'}
        aria-invalid={isInvalid || undefined}
        data-open={open || undefined}
        data-invalid={isInvalid || undefined}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-10 w-full items-center justify-between rounded-2xl border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50',
          isInvalid ? 'border-destructive' : 'border-border',
        )}
      >
        <span className={cn(!displayValue && 'text-muted-foreground')}>
          {displayValue || placeholder}
        </span>
        <span aria-hidden="true" className="ml-2 flex items-center text-muted-foreground">
          {icon ?? DefaultCalendarIcon}
        </span>
      </button>

      {name ? <input type="hidden" name={name} value={current ?? ''} /> : null}

      {mounted ? (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Calendario"
          className="absolute top-full z-50 mt-1 w-64 rounded-3xl border border-border bg-card p-3 shadow-lg will-change-transform"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Elegir mes y año"
              aria-expanded={picker !== 'day'}
              onClick={() => setPicker((p) => (p === 'day' ? 'year' : 'day'))}
              className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-sm font-medium capitalize text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>
                {picker === 'year'
                  ? `${yearWindow[0]} – ${yearWindow[yearWindow.length - 1]}`
                  : `${monthOptions[view.m]?.label} ${view.y}`}
              </span>
              <span
                className={cn(
                  'flex items-center text-muted-foreground transition-transform',
                  picker !== 'day' && 'rotate-180',
                )}
              >
                {ChevronDownIcon}
              </span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={picker === 'year' ? 'Años anteriores' : 'Mes anterior'}
                onClick={() =>
                  picker === 'year'
                    ? setView((v) => ({ ...v, y: v.y - 12 }))
                    : shiftMonth(-1)
                }
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {prevIcon ?? '‹'}
              </button>
              <button
                type="button"
                aria-label={picker === 'year' ? 'Años siguientes' : 'Mes siguiente'}
                onClick={() =>
                  picker === 'year'
                    ? setView((v) => ({ ...v, y: v.y + 12 }))
                    : shiftMonth(1)
                }
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {nextIcon ?? '›'}
              </button>
            </div>
          </div>

          {picker === 'day' ? (
            <>
              <div className="mb-1 grid grid-cols-7 gap-1">
                {WEEKDAYS.map((day) => (
                  <span
                    key={day}
                    aria-hidden="true"
                    className="flex h-7 items-center justify-center text-xs font-medium text-muted-foreground"
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div role="grid" aria-labelledby={gridId} className="grid grid-cols-7 gap-1">
                {cells.map((day, i) => {
                  if (day == null) return <span key={`empty-${i}`} aria-hidden="true" />;
                  const iso = toISO(view.y, view.m, day);
                  const isSelected = current === iso;
                  const isToday = today.y === view.y && today.m === view.m && today.d === day;
                  const outOfRange = isOutOfRange(iso);
                  return (
                    <button
                      key={iso}
                      type="button"
                      role="gridcell"
                      aria-selected={isSelected}
                      aria-current={isToday ? 'date' : undefined}
                      disabled={outOfRange}
                      onClick={() => commit(iso)}
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-30',
                        isSelected
                          ? 'bg-primary text-on-primary'
                          : 'text-foreground hover:bg-muted',
                        !isSelected && isToday && 'ring-1 ring-inset ring-border',
                      )}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </>
          ) : picker === 'month' ? (
            <div className="grid grid-cols-3 gap-2">
              {monthOptions.map((opt) => {
                const isSelected = view.m === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => {
                      setView((v) => ({ ...v, m: opt.value }));
                      setPicker('day');
                    }}
                    className={cn(
                      'flex h-10 items-center justify-center rounded-xl text-sm capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'text-foreground hover:bg-muted',
                    )}
                  >
                    {opt.label.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {yearWindow.map((y) => {
                const isSelected = view.y === y;
                return (
                  <button
                    key={y}
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => {
                      setView((v) => ({ ...v, y }));
                      setPicker('month');
                    }}
                    className={cn(
                      'flex h-10 items-center justify-center rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'text-foreground hover:bg-muted',
                    )}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
