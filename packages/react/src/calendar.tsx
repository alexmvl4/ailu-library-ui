import * as React from 'react';
import { cn } from './cn';

/** Fecha en formato ISO `YYYY-MM-DD`, igual que el DatePicker. */
export type CalendarDate = string;

export interface CalendarRange {
  start: CalendarDate | null;
  end: CalendarDate | null;
}

export type FirstDayOfWeek = 'sun' | 'mon';

/*
 * Helpers de fecha duplicados a propósito: los del DatePicker son privados de
 * su módulo y extraerlos obligaría a modificar un componente ya existente.
 */
const pad = (n: number) => String(n).padStart(2, '0');
const toISO = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

function parseISO(value?: CalendarDate | null) {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return { y: Number(match[1]), m: Number(match[2]) - 1, d: Number(match[3]) };
}

/** `YYYY-MM-DD` -> número comparable, para límites y orden. */
function rank(value?: CalendarDate | null): number | null {
  const p = parseISO(value);
  return p ? p.y * 10000 + p.m * 100 + p.d : null;
}

const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

const WEEKDAYS_MON = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
const WEEKDAYS_SUN = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'];

function firstWeekday(y: number, m: number, first: FirstDayOfWeek) {
  const day = new Date(y, m, 1).getDay();
  return first === 'mon' ? (day + 6) % 7 : day;
}

const NavIcon = ({ left }: { left: boolean }) => (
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
    <path d={left ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);

interface BaseCalendarProps {
  minValue?: CalendarDate;
  maxValue?: CalendarDate;
  /** Marca fechas como no disponibles (festivos, agenda llena…). */
  isDateUnavailable?: (date: CalendarDate) => boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  firstDayOfWeek?: FirstDayOfWeek;
  /** Fecha enfocada al abrir, en modo no controlado. */
  focusedValue?: CalendarDate;
  onFocusChange?: (date: CalendarDate) => void;
  locale?: string;
  className?: string;
  'aria-label'?: string;
}

/** Estado compartido por la rejilla, sea de selección simple o de rango. */
interface GridState {
  year: number;
  month: number;
  isSelected: (iso: CalendarDate) => boolean;
  isRangeEdge?: (iso: CalendarDate) => 'start' | 'end' | null;
  isInRange?: (iso: CalendarDate) => boolean;
  onPick: (iso: CalendarDate) => void;
  onHover?: (iso: CalendarDate | null) => void;
}

function useMonthNavigation(initial: CalendarDate | undefined) {
  const today = new Date();
  const seed = parseISO(initial) ?? {
    y: today.getFullYear(),
    m: today.getMonth(),
  };
  const [cursor, setCursor] = React.useState({ y: seed.y, m: seed.m });
  const shift = (delta: number) =>
    setCursor(({ y, m }) => {
      const next = m + delta;
      return { y: y + Math.floor(next / 12), m: ((next % 12) + 12) % 12 };
    });
  return { cursor, shift, setCursor };
}

/** Cabecera con el mes visible y los botones de navegación. */
function CalendarHeader({
  year,
  month,
  locale,
  onPrev,
  onNext,
  disabled,
}: {
  year: number;
  month: number;
  locale: string;
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
}) {
  const heading = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month, 1));

  const navClass =
    'inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50';

  return (
    <div className="calendar__header mb-2 flex items-center justify-between">
      <button
        type="button"
        onClick={onPrev}
        disabled={disabled}
        aria-label="Mes anterior"
        className={navClass}
      >
        <NavIcon left />
      </button>
      <span
        aria-live="polite"
        className="calendar__heading text-sm font-medium text-foreground capitalize"
      >
        {heading}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        aria-label="Mes siguiente"
        className={navClass}
      >
        <NavIcon left={false} />
      </button>
    </div>
  );
}

/** Rejilla de un mes. Compartida por Calendar y RangeCalendar. */
function CalendarGrid({
  state,
  firstDayOfWeek,
  minValue,
  maxValue,
  isDateUnavailable,
  isDisabled,
  isReadOnly,
}: {
  state: GridState;
  firstDayOfWeek: FirstDayOfWeek;
  minValue?: CalendarDate;
  maxValue?: CalendarDate;
  isDateUnavailable?: (date: CalendarDate) => boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
}) {
  const { year, month } = state;
  const weekdays = firstDayOfWeek === 'mon' ? WEEKDAYS_MON : WEEKDAYS_SUN;
  const lead = firstWeekday(year, month, firstDayOfWeek);
  const total = daysInMonth(year, month);
  const min = rank(minValue);
  const max = rank(maxValue);
  const todayISO = (() => {
    const t = new Date();
    return toISO(t.getFullYear(), t.getMonth(), t.getDate());
  })();

  const cells: (number | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];

  return (
    <div role="grid" className="calendar__grid">
      <div role="row" className="mb-1 grid grid-cols-7 gap-0.5">
        {weekdays.map((d) => (
          <span
            key={d}
            role="columnheader"
            aria-label={d}
            className="calendar__header-cell grid h-7 place-items-center text-xs text-muted-foreground"
          >
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (day === null) return <span key={`empty-${i}`} />;
          const iso = toISO(year, month, day);
          const r = rank(iso) as number;
          const outOfBounds =
            (min !== null && r < min) || (max !== null && r > max);
          const unavailable = isDateUnavailable?.(iso) ?? false;
          const disabled = isDisabled || outOfBounds || unavailable;
          const selected = state.isSelected(iso);
          const edge = state.isRangeEdge?.(iso) ?? null;
          const inRange = state.isInRange?.(iso) ?? false;

          return (
            <button
              key={iso}
              type="button"
              role="gridcell"
              disabled={disabled}
              aria-selected={selected || !!edge}
              aria-current={iso === todayISO ? 'date' : undefined}
              onClick={() => !disabled && !isReadOnly && state.onPick(iso)}
              onPointerEnter={() => !disabled && state.onHover?.(iso)}
              data-selected={selected || undefined}
              data-in-range={inRange || undefined}
              className={cn(
                'calendar__cell grid h-8 place-items-center text-sm transition-colors',
                // Los extremos redondean solo por fuera para que el tramo
                // intermedio se lea como una barra continua.
                edge === 'start' && 'rounded-l-md',
                edge === 'end' && 'rounded-r-md',
                !edge && !inRange && 'rounded-md',
                selected || edge
                  ? 'bg-primary text-on-primary'
                  : inRange
                    ? 'bg-[color-mix(in_srgb,var(--primary)_16%,var(--card))] text-foreground'
                    : 'text-foreground hover:bg-muted',
                iso === todayISO &&
                  !selected &&
                  !edge &&
                  'font-semibold text-primary',
                disabled && 'cursor-not-allowed text-muted-foreground opacity-40 hover:bg-transparent',
                unavailable && !outOfBounds && 'line-through',
                isReadOnly && 'cursor-default',
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const shellClass =
  'calendar w-64 rounded-2xl border border-border bg-card p-3 text-card-foreground';

export interface CalendarProps extends BaseCalendarProps {
  selectionMode?: 'single' | 'multiple';
  value?: CalendarDate | CalendarDate[] | null;
  defaultValue?: CalendarDate | CalendarDate[] | null;
  onChange?: (value: CalendarDate | CalendarDate[] | null) => void;
}

/** Calendario de selección de fecha, simple o múltiple. */
export function Calendar({
  selectionMode = 'single',
  value,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  isDateUnavailable,
  isDisabled,
  isReadOnly,
  isInvalid,
  firstDayOfWeek = 'mon',
  focusedValue,
  onFocusChange,
  locale = 'es-MX',
  className,
  ...props
}: CalendarProps) {
  const isControlled = value !== undefined;
  const normalize = (v: CalendarDate | CalendarDate[] | null | undefined) =>
    v == null ? [] : Array.isArray(v) ? v : [v];

  const [internal, setInternal] = React.useState<CalendarDate[]>(() =>
    normalize(defaultValue),
  );
  const selected = isControlled ? normalize(value) : internal;

  const anchor = focusedValue ?? selected[0];
  const { cursor, shift } = useMonthNavigation(anchor);

  const emit = (next: CalendarDate[]) => {
    if (!isControlled) setInternal(next);
    if (selectionMode === 'multiple') onChange?.(next);
    else onChange?.(next[0] ?? null);
  };

  const onPick = (iso: CalendarDate) => {
    onFocusChange?.(iso);
    if (selectionMode === 'multiple') {
      emit(
        selected.includes(iso)
          ? selected.filter((d) => d !== iso)
          : [...selected, iso].sort(),
      );
    } else {
      // Volver a pulsar la fecha ya seleccionada la deselecciona.
      emit(selected[0] === iso ? [] : [iso]);
    }
  };

  return (
    <div
      role="application"
      aria-label={props['aria-label'] ?? 'Calendario'}
      data-invalid={isInvalid || undefined}
      className={cn(shellClass, isInvalid && 'border-destructive', className)}
    >
      <CalendarHeader
        year={cursor.y}
        month={cursor.m}
        locale={locale}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        disabled={isDisabled}
      />
      <CalendarGrid
        state={{
          year: cursor.y,
          month: cursor.m,
          isSelected: (iso) => selected.includes(iso),
          onPick,
        }}
        firstDayOfWeek={firstDayOfWeek}
        minValue={minValue}
        maxValue={maxValue}
        isDateUnavailable={isDateUnavailable}
        isDisabled={isDisabled}
        isReadOnly={isReadOnly}
      />
    </div>
  );
}

export interface RangeCalendarProps extends BaseCalendarProps {
  value?: CalendarRange | null;
  defaultValue?: CalendarRange | null;
  onChange?: (value: CalendarRange) => void;
}

/** Calendario de selección de rango, con previsualización al pasar el cursor. */
export function RangeCalendar({
  value,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  isDateUnavailable,
  isDisabled,
  isReadOnly,
  isInvalid,
  firstDayOfWeek = 'mon',
  focusedValue,
  onFocusChange,
  locale = 'es-MX',
  className,
  ...props
}: RangeCalendarProps) {
  const isControlled = value !== undefined;
  const empty: CalendarRange = { start: null, end: null };
  const [internal, setInternal] = React.useState<CalendarRange>(
    defaultValue ?? empty,
  );
  const range = isControlled ? (value ?? empty) : internal;
  // `anchorDate` es el primer extremo del gesto en curso: mientras exista, el
  // hover previsualiza el tramo sin haberlo confirmado todavía.
  const [anchorDate, setAnchorDate] = React.useState<CalendarDate | null>(null);
  const [hovered, setHovered] = React.useState<CalendarDate | null>(null);

  const { cursor, shift } = useMonthNavigation(
    focusedValue ?? range.start ?? undefined,
  );

  const emit = (next: CalendarRange) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const onPick = (iso: CalendarDate) => {
    onFocusChange?.(iso);
    if (anchorDate === null) {
      setAnchorDate(iso);
      emit({ start: iso, end: null });
      return;
    }
    // El segundo clic puede caer antes del ancla: se ordenan los extremos.
    const [start, end] =
      (rank(iso) as number) < (rank(anchorDate) as number)
        ? [iso, anchorDate]
        : [anchorDate, iso];
    setAnchorDate(null);
    setHovered(null);
    emit({ start, end });
  };

  const effectiveEnd = range.end ?? (anchorDate ? hovered : null);
  const lo = Math.min(
    rank(range.start) ?? Infinity,
    rank(effectiveEnd) ?? Infinity,
  );
  const hi = Math.max(
    rank(range.start) ?? -Infinity,
    rank(effectiveEnd) ?? -Infinity,
  );

  return (
    <div
      role="application"
      aria-label={props['aria-label'] ?? 'Calendario de rango'}
      data-invalid={isInvalid || undefined}
      className={cn(shellClass, isInvalid && 'border-destructive', className)}
    >
      <CalendarHeader
        year={cursor.y}
        month={cursor.m}
        locale={locale}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        disabled={isDisabled}
      />
      <CalendarGrid
        state={{
          year: cursor.y,
          month: cursor.m,
          isSelected: () => false,
          isRangeEdge: (iso) => {
            if (iso === range.start) return 'start';
            if (iso === effectiveEnd) return 'end';
            return null;
          },
          isInRange: (iso) => {
            const r = rank(iso) as number;
            return r > lo && r < hi;
          },
          onPick,
          onHover: setHovered,
        }}
        firstDayOfWeek={firstDayOfWeek}
        minValue={minValue}
        maxValue={maxValue}
        isDateUnavailable={isDateUnavailable}
        isDisabled={isDisabled}
        isReadOnly={isReadOnly}
      />
    </div>
  );
}
