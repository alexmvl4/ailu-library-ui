import * as React from 'react';
import { cn } from './cn';
import { IconButton } from './icon-button';

export type CalendarViewDate = string;

export type CalendarViewEventColor =
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

export interface CalendarViewEvent {
  id: string;
  title: string;
  date: CalendarViewDate;
  time?: string;
  color?: CalendarViewEventColor;
}

export interface CalendarViewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect' | 'defaultValue'> {
  events?: readonly CalendarViewEvent[];
  /** Día seleccionado (`YYYY-MM-DD`). */
  value?: CalendarViewDate | null;
  defaultValue?: CalendarViewDate | null;
  onSelect?: (date: CalendarViewDate) => void;
  /** Lista los eventos del día seleccionado bajo la rejilla. */
  showDayEvents?: boolean;
  firstDayOfWeek?: 'sun' | 'mon';
  locale?: string;
  emptyMessage?: React.ReactNode;
}

const pad = (n: number) => String(n).padStart(2, '0');
const toISO = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

function parseISO(value?: CalendarViewDate | null) {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return { y: Number(match[1]), m: Number(match[2]) - 1, d: Number(match[3]) };
}

const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

const WEEKDAYS_MON = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const WEEKDAYS_SUN = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

const dotColors: Record<CalendarViewEventColor, string> = {
  accent: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
};

const NavIcon = ({ left }: { left: boolean }) => (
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
    <path d={left ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);

const todayISO = () => {
  const t = new Date();
  return toISO(t.getFullYear(), t.getMonth(), t.getDate());
};

/**
 * Calendario compacto de panel: rejilla del mes con puntos de actividad y la
 * agenda del día seleccionado.
 *
 * Se diferencia de `FsCalendar` en la densidad: aquél despliega los eventos
 * dentro de cada celda y necesita el ancho de una página; éste cabe en la
 * columna de un dashboard resumiendo cada día en puntos.
 */
export const CalendarView = React.forwardRef<HTMLDivElement, CalendarViewProps>(
  (
    {
      className,
      events = [],
      value,
      defaultValue,
      onSelect,
      showDayEvents = true,
      firstDayOfWeek = 'mon',
      locale = 'es-MX',
      emptyMessage = 'Sin actividad este día.',
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<CalendarViewDate | null>(
      defaultValue ?? todayISO(),
    );
    const selected = isControlled ? value : internal;

    const anchor = parseISO(selected) ?? parseISO(todayISO())!;
    const [cursor, setCursor] = React.useState({ y: anchor.y, m: anchor.m });

    /** Índice de eventos por día: evita recorrer la lista en cada celda. */
    const byDay = React.useMemo(() => {
      const map = new Map<CalendarViewDate, CalendarViewEvent[]>();
      for (const event of events) {
        const list = map.get(event.date);
        if (list) list.push(event);
        else map.set(event.date, [event]);
      }
      for (const list of map.values()) {
        list.sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
      }
      return map;
    }, [events]);

    const shift = (delta: number) =>
      setCursor(({ y, m }) => {
        const next = m + delta;
        return { y: y + Math.floor(next / 12), m: ((next % 12) + 12) % 12 };
      });

    const weekdays = firstDayOfWeek === 'mon' ? WEEKDAYS_MON : WEEKDAYS_SUN;
    const firstDay = new Date(cursor.y, cursor.m, 1).getDay();
    const lead = firstDayOfWeek === 'mon' ? (firstDay + 6) % 7 : firstDay;
    const total = daysInMonth(cursor.y, cursor.m);
    const today = todayISO();

    const heading = new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(cursor.y, cursor.m, 1));

    const pick = (iso: CalendarViewDate) => {
      if (!isControlled) setInternal(iso);
      onSelect?.(iso);
    };

    const dayEvents = selected ? (byDay.get(selected) ?? []) : [];

    return (
      <div
        ref={ref}
        className={cn(
          'calendar-view flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-border bg-card p-3',
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between">
          <IconButton size="sm" variant="ghost" aria-label="Mes anterior" onPress={() => shift(-1)}>
            <NavIcon left />
          </IconButton>
          <span className="text-sm font-medium text-foreground capitalize">{heading}</span>
          <IconButton size="sm" variant="ghost" aria-label="Mes siguiente" onPress={() => shift(1)}>
            <NavIcon left={false} />
          </IconButton>
        </div>

        <div>
          <div className="mb-1 grid grid-cols-7">
            {weekdays.map((d, i) => (
              <span
                key={`${d}-${i}`}
                className="grid h-6 place-items-center text-xs text-muted-foreground"
              >
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {Array.from({ length: lead }, (_, i) => (
              <span key={`lead-${i}`} />
            ))}
            {Array.from({ length: total }, (_, i) => {
              const day = i + 1;
              const iso = toISO(cursor.y, cursor.m, day);
              const list = byDay.get(iso) ?? [];
              const isSelected = iso === selected;

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => pick(iso)}
                  aria-pressed={isSelected}
                  aria-label={`${day}${list.length ? `, ${list.length} eventos` : ''}`}
                  className={cn(
                    'calendar-view__day relative grid h-9 place-items-center rounded-lg text-sm transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isSelected
                      ? 'bg-primary font-medium text-on-primary'
                      : iso === today
                        ? 'font-semibold text-primary hover:bg-muted'
                        : 'text-foreground hover:bg-muted',
                  )}
                >
                  {day}
                  {/* Máximo tres puntos: más se solapan en 36px y dejan de
                      distinguirse, así que a partir de ahí el número lo da el
                      aria-label y la lista inferior. */}
                  {list.length > 0 ? (
                    <span className="absolute bottom-1 flex gap-0.5">
                      {list.slice(0, 3).map((event) => (
                        <span
                          key={event.id}
                          className={cn(
                            'size-1 rounded-full',
                            isSelected
                              ? 'bg-on-primary'
                              : dotColors[event.color ?? 'accent'],
                          )}
                        />
                      ))}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {showDayEvents ? (
          <div className="calendar-view__events flex flex-col gap-1 border-t border-border pt-3">
            {dayEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground">{emptyMessage}</p>
            ) : (
              dayEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-2 text-sm">
                  <span
                    aria-hidden="true"
                    className={cn('size-1.5 shrink-0 rounded-full', dotColors[event.color ?? 'accent'])}
                  />
                  {event.time ? (
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {event.time}
                    </span>
                  ) : null}
                  <span className="truncate text-foreground">{event.title}</span>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>
    );
  },
);
CalendarView.displayName = 'CalendarView';
