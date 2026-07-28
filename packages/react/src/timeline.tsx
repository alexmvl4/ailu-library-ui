import * as React from 'react';
import { cn } from './cn';

export type TimelineColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/** Lado del eje en el que se coloca cada entrada. */
export type TimelineAlign = 'left' | 'alternate';

export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  align?: TimelineAlign;
}

const TimelineContext = React.createContext<{ align: TimelineAlign }>({
  align: 'left',
});

const IndexContext = React.createContext(0);
const LastContext = React.createContext(false);

/**
 * Secuencia cronológica de eventos sobre un eje vertical.
 *
 * A diferencia de Steps —que mide el progreso de un flujo y tiene un paso
 * "actual"— Timeline solo narra hechos ya ocurridos, sin estado activo.
 */
const TimelineRoot = React.forwardRef<HTMLOListElement, TimelineProps>(
  ({ className, align = 'left', children, ...props }, ref) => {
    const items = React.Children.toArray(children);
    return (
      <TimelineContext.Provider value={{ align }}>
        <ol
          ref={ref}
          data-align={align}
          className={cn('timeline flex flex-col', className)}
          {...props}
        >
          {items.map((child, i) => (
            <IndexContext.Provider key={i} value={i}>
              <LastContext.Provider value={i === items.length - 1}>
                {child}
              </LastContext.Provider>
            </IndexContext.Provider>
          ))}
        </ol>
      </TimelineContext.Provider>
    );
  },
);
TimelineRoot.displayName = 'Timeline';

const dotColors: Record<TimelineColor, string> = {
  default: 'border-border bg-card',
  accent: 'border-primary bg-primary',
  success: 'border-success bg-success',
  warning: 'border-warning bg-warning',
  danger: 'border-destructive bg-destructive',
};

export interface TimelineItemProps
  extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Marca temporal del evento. */
  time?: React.ReactNode;
  color?: TimelineColor;
  /** Contenido del marcador. Si se pasa, sustituye al punto. */
  icon?: React.ReactNode;
}

export const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  (
    { className, title, description, time, color = 'accent', icon, children, ...props },
    ref,
  ) => {
    const { align } = React.useContext(TimelineContext);
    const index = React.useContext(IndexContext);
    const isLast = React.useContext(LastContext);
    const onRight = align === 'alternate' && index % 2 === 1;

    const marker = (
      <span className="relative flex flex-col items-center">
        <span
          className={cn(
            'timeline__dot z-10 grid place-items-center rounded-full border-2',
            icon ? 'size-8 bg-card text-foreground' : 'size-3',
            icon ? 'border-border' : dotColors[color],
          )}
        >
          {icon}
        </span>
        {/* El eje conecta con la entrada siguiente; la última no lo lleva. */}
        {isLast ? null : (
          <span
            aria-hidden="true"
            className="timeline__connector w-0.5 flex-1 bg-border"
          />
        )}
      </span>
    );

    const body = (
      <div className={cn('flex flex-col gap-0.5 pb-6', onRight && 'items-end text-right')}>
        {time ? (
          <span className="timeline__time text-xs text-muted-foreground">{time}</span>
        ) : null}
        <span className="timeline__title text-sm font-medium text-foreground">
          {title}
        </span>
        {description ? (
          <span className="timeline__description text-sm text-muted-foreground">
            {description}
          </span>
        ) : null}
        {children}
      </div>
    );

    if (align === 'alternate') {
      return (
        <li
          ref={ref}
          className={cn('timeline__item grid grid-cols-[1fr_auto_1fr] gap-3', className)}
          {...props}
        >
          <div>{onRight ? null : body}</div>
          {marker}
          <div>{onRight ? body : null}</div>
        </li>
      );
    }

    return (
      <li
        ref={ref}
        className={cn('timeline__item flex gap-3', className)}
        {...props}
      >
        {marker}
        {body}
      </li>
    );
  },
);
TimelineItem.displayName = 'Timeline.Item';

type TimelineComponent = typeof TimelineRoot & {
  Root: typeof TimelineRoot;
  Item: typeof TimelineItem;
};

export const Timeline = Object.assign(TimelineRoot, {
  Root: TimelineRoot,
  Item: TimelineItem,
}) as TimelineComponent;
