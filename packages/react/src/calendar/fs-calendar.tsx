import * as React from 'react';
import { cn } from '../cn';
import { IconButton } from '../icon-button';
import { Segment } from '../segment';

/** Fecha ISO `YYYY-MM-DD`, igual que el resto de la librería. */
export type FsDate = string;

export type FsCalendarView = 'month' | 'week';

export type FsEventColor =
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral';

export interface FsEvent<T = unknown> {
  id: string;
  title: string;
  /** Día del evento (`YYYY-MM-DD`). */
  date: FsDate;
  /** Hora de inicio `HH:mm`. Ordena los eventos dentro del día. */
  startTime?: string;
  endTime?: string;
  color?: FsEventColor;
  /** Marca el evento como cancelado: se muestra tachado y atenuado. */
  isCancelled?: boolean;
  data?: T;
}

export interface FsCalendarProps<T = unknown> {
  events: readonly FsEvent<T>[];
  /** Mes o semana visible (`YYYY-MM-DD`). Cualquier día dentro del periodo. */
  value?: FsDate;
  defaultValue?: FsDate;
  onValueChange?: (date: FsDate) => void;
  view?: FsCalendarView;
  defaultView?: FsCalendarView;
  onViewChange?: (view: FsCalendarView) => void;
  onEventClick?: (event: FsEvent<T>) => void;
  onDayClick?: (date: FsDate) => void;
  /** Máximo de eventos por celda antes de resumir con "+N". */
  maxPerDay?: number;
  firstDayOfWeek?: 'sun' | 'mon';
  locale?: string;
  isLoading?: boolean;
  className?: string;
  'aria-label'?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
const toISO = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

function parseISO(value?: FsDate | null) {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return { y: Number(match[1]), m: Number(match[2]) - 1, d: Number(match[3]) };
}

const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

const WEEKDAYS_MON = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const WEEKDAYS_SUN = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function firstWeekday(y: number, m: number, first: 'sun' | 'mon') {
  const day = new Date(y, m, 1).getDay();
  return first === 'mon' ? (day + 6) % 7 : day;
}

const eventColors: Record<FsEventColor, string> = {
  accent: 'bg-[color-mix(in_srgb,var(--primary)_16%,var(--card))] text-primary',
  success: 'bg-[color-mix(in_srgb,var(--success)_16%,var(--card))] text-success',
  warning: 'bg-[color-mix(in_srgb,var(--warning)_20%,var(--card))] text-warning',
  danger:
    'bg-[color-mix(in_srgb,var(--destructive)_16%,var(--card))] text-destructive',
  neutral: 'bg-muted text-muted-foreground',
};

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

const todayISO = () => {
  const t = new Date();
  return toISO(t.getFullYear(), t.getMonth(), t.getDate());
};

/**
 * Agenda de mes o semana con los eventos de cada día.
 *
 * Se separa del `Calendar` a propósito: aquél selecciona una fecha y devuelve un
 * valor; éste no selecciona nada, muestra qué ocurre cada día y deja que el
 * consumidor reaccione a los clics.
 */
export function FsCalendar<T = unknown>({
  events,
  value,
  defaultValue,
  onValueChange,
  view,
  defaultView = 'month',
  onViewChange,
  onEventClick,
  onDayClick,
  maxPerDay = 3,
  firstDayOfWeek = 'mon',
  locale = 'es-MX',
  isLoading = false,
  className,
  ...props
}: FsCalendarProps<T>) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<FsDate>(
    defaultValue ?? todayISO(),
  );
  const cursor = parseISO(isControlled ? value : internal) ?? parseISO(todayISO())!;

  const isViewControlled = view !== undefined;
  const [internalView, setInternalView] = React.useState<FsCalendarView>(defaultView);
  const currentView = isViewControlled ? view : internalView;

  const setCursor = (iso: FsDate) => {
    if (!isControlled) setInternal(iso);
    onValueChange?.(iso);
  };

  const setView = (next: FsCalendarView) => {
    if (!isViewControlled) setInternalView(next);
    onViewChange?.(next);
  };

  /**
   * Índice de eventos por día, construido una vez por cambio de lista.
   * Sin él, cada celda recorrería el array completo: con un mes de clases eso
   * son cientos de pasadas por render.
   */
  const byDay = React.useMemo(() => {
    const map = new Map<FsDate, FsEvent<T>[]>();
    for (const event of events) {
      const list = map.get(event.date);
      if (list) list.push(event);
      else map.set(event.date, [event]);
    }
    for (const list of map.values()) {
      list.sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''));
    }
    return map;
  }, [events]);

  const shift = (delta: number) => {
    if (currentView === 'week') {
      const base = new Date(cursor.y, cursor.m, cursor.d + delta * 7);
      setCursor(toISO(base.getFullYear(), base.getMonth(), base.getDate()));
      return;
    }
    const next = cursor.m + delta;
    const y = cursor.y + Math.floor(next / 12);
    const m = ((next % 12) + 12) % 12;
    setCursor(toISO(y, m, Math.min(cursor.d, daysInMonth(y, m))));
  };

  /** Días visibles según la vista. */
  const days = React.useMemo<(FsDate | null)[]>(() => {
    if (currentView === 'week') {
      const base = new Date(cursor.y, cursor.m, cursor.d);
      const offset =
        firstDayOfWeek === 'mon' ? (base.getDay() + 6) % 7 : base.getDay();
      const start = new Date(cursor.y, cursor.m, cursor.d - offset);
      return Array.from({ length: 7 }, (_, i) => {
        const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        return toISO(day.getFullYear(), day.getMonth(), day.getDate());
      });
    }
    const lead = firstWeekday(cursor.y, cursor.m, firstDayOfWeek);
    const total = daysInMonth(cursor.y, cursor.m);
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: total }, (_, i) => toISO(cursor.y, cursor.m, i + 1)),
    ];
  }, [currentView, cursor.y, cursor.m, cursor.d, firstDayOfWeek]);

  const weekdays = firstDayOfWeek === 'mon' ? WEEKDAYS_MON : WEEKDAYS_SUN;
  const today = todayISO();

  const heading = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(cursor.y, cursor.m, 1));

  return (
    <div
      className={cn(
        'fs-calendar flex w-full flex-col rounded-2xl border border-border bg-card',
        className,
      )}
      aria-label={props['aria-label'] ?? 'Agenda'}
      aria-busy={isLoading || undefined}
    >
      <div className="fs-calendar__header flex flex-wrap items-center justify-between gap-3 border-b border-border p-3">
        <div className="flex items-center gap-1">
          <IconButton
            size="sm"
            variant="ghost"
            aria-label={currentView === 'week' ? 'Semana anterior' : 'Mes anterior'}
            onPress={() => shift(-1)}
          >
            <NavIcon left />
          </IconButton>
          <span className="min-w-40 text-center text-sm font-medium text-foreground capitalize">
            {heading}
          </span>
          <IconButton
            size="sm"
            variant="ghost"
            aria-label={currentView === 'week' ? 'Semana siguiente' : 'Mes siguiente'}
            onPress={() => shift(1)}
          >
            <NavIcon left={false} />
          </IconButton>
        </div>

        <Segment
          size="sm"
          selectedKeys={[currentView]}
          onSelectionChange={(keys) => {
            const next = [...keys][0] as FsCalendarView | undefined;
            if (next) setView(next);
          }}
          disallowEmptySelection
          aria-label="Vista de la agenda"
        >
          <Segment.Item id="month">Mes</Segment.Item>
          <Segment.Item id="week">Semana</Segment.Item>
        </Segment>
      </div>

      <div className="grid grid-cols-7 border-b border-border">
        {weekdays.map((d) => (
          <span
            key={d}
            className="fs-calendar__weekday px-2 py-2 text-center text-xs text-muted-foreground"
          >
            {d}
          </span>
        ))}
      </div>

      <div className="fs-calendar__grid grid grid-cols-7">
        {days.map((iso, i) => {
          if (!iso) return <div key={`empty-${i}`} className="min-h-24 border-b border-r border-border last:border-r-0" />;
          const dayEvents = byDay.get(iso) ?? [];
          const shown = dayEvents.slice(0, maxPerDay);
          const rest = dayEvents.length - shown.length;
          const parsed = parseISO(iso)!;
          const isToday = iso === today;
          const isOutside = currentView === 'month' && parsed.m !== cursor.m;

          return (
            <div
              key={iso}
              className={cn(
                'fs-calendar__day flex min-h-24 flex-col gap-1 border-b border-r border-border p-1.5 last:border-r-0',
                isOutside && 'bg-muted/40',
              )}
            >
              <button
                type="button"
                onClick={() => onDayClick?.(iso)}
                className={cn(
                  'self-start rounded-md px-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isToday
                    ? 'bg-primary font-semibold text-on-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
                aria-label={`Día ${parsed.d}${dayEvents.length ? `, ${dayEvents.length} eventos` : ''}`}
              >
                {parsed.d}
              </button>

              {shown.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onEventClick?.(event)}
                  title={event.title}
                  className={cn(
                    'fs-calendar__event w-full truncate rounded-md px-1.5 py-0.5 text-left text-xs transition-opacity hover:opacity-80',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    eventColors[event.color ?? 'accent'],
                    event.isCancelled && 'line-through opacity-60',
                  )}
                >
                  {event.startTime ? (
                    <span className="mr-1 tabular-nums opacity-80">
                      {event.startTime}
                    </span>
                  ) : null}
                  {event.title}
                </button>
              ))}

              {rest > 0 ? (
                <button
                  type="button"
                  onClick={() => onDayClick?.(iso)}
                  className="self-start px-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  +{rest} más
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
