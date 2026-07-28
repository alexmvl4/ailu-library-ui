import * as React from 'react';
import { cn } from './cn';

export type StepsOrientation = 'horizontal' | 'vertical';
export type StepsSize = 'sm' | 'md';
export type StepStatus = 'completed' | 'current' | 'upcoming';

export interface StepsProps extends React.HTMLAttributes<HTMLElement> {
  /** Índice del paso actual, base 0. */
  current?: number;
  orientation?: StepsOrientation;
  size?: StepsSize;
  /** Permite volver a pasos ya completados. */
  onStepChange?: (index: number) => void;
}

interface StepsContextValue {
  current: number;
  orientation: StepsOrientation;
  size: StepsSize;
  onStepChange?: (index: number) => void;
  total: number;
}

const StepsContext = React.createContext<StepsContextValue | null>(null);

/**
 * El índice llega por contexto desde el padre, que lo deriva de la posición
 * del hijo. Un contador mutado durante el render se descuadraría en StrictMode
 * o con renders concurrentes.
 */
const StepIndexContext = React.createContext(0);

function useSteps() {
  const ctx = React.useContext(StepsContext);
  if (!ctx) throw new Error('Steps.Item must be used within <Steps>');
  return ctx;
}

const CheckIcon = (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/**
 * Indicador de progreso por pasos en un flujo de varias etapas.
 *
 * El índice de cada paso se deriva de su posición entre los hijos, así que el
 * consumidor no tiene que numerarlos a mano ni mantenerlos sincronizados.
 */
const StepsRoot = React.forwardRef<HTMLElement, StepsProps>(
  (
    {
      className,
      current = 0,
      orientation = 'horizontal',
      size = 'md',
      onStepChange,
      children,
      ...props
    },
    ref,
  ) => {
    const items = React.Children.toArray(children);

    return (
      <StepsContext.Provider
        value={{ current, orientation, size, onStepChange, total: items.length }}
      >
        <nav
          ref={ref}
          aria-label={props['aria-label'] ?? 'Progreso'}
          data-orientation={orientation}
          className={cn('steps', className)}
          {...props}
        >
          <ol
            className={cn(
              'flex',
              orientation === 'vertical'
                ? 'steps--vertical flex-col gap-0'
                : 'steps--horizontal flex-row items-start',
            )}
          >
            {items.map((child, i) => (
              <StepIndexContext.Provider key={i} value={i}>
                {child}
              </StepIndexContext.Provider>
            ))}
          </ol>
        </nav>
      </StepsContext.Provider>
    );
  },
);
StepsRoot.displayName = 'Steps';

export interface StepProps
  extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Icono del marcador. Por defecto, número o check si está completado. */
  icon?: React.ReactNode;
}

export const Step = React.forwardRef<HTMLLIElement, StepProps>(
  ({ className, title, description, icon, ...props }, ref) => {
    const { current, orientation, size, onStepChange, total } = useSteps();
    const index = React.useContext(StepIndexContext);
    const status: StepStatus =
      index < current ? 'completed' : index === current ? 'current' : 'upcoming';
    const isLast = index === total - 1;
    const clickable = onStepChange && status === 'completed';
    const isVertical = orientation === 'vertical';
    const markerSize = size === 'sm' ? 'size-6 text-xs' : 'size-8 text-sm';

    const marker = (
      <span
        className={cn(
          'steps__marker z-10 grid shrink-0 place-items-center rounded-full border-2 font-medium transition-colors',
          markerSize,
          status === 'completed' && 'border-primary bg-primary text-on-primary',
          status === 'current' && 'border-primary bg-card text-primary',
          status === 'upcoming' && 'border-border bg-card text-muted-foreground',
        )}
      >
        {icon ?? (status === 'completed' ? CheckIcon : index + 1)}
      </span>
    );

    /** La línea conecta con el paso siguiente; el último no la lleva. */
    const connector = isLast ? null : (
      <span
        aria-hidden="true"
        className={cn(
          'steps__connector bg-border',
          status === 'completed' && 'bg-primary',
          isVertical
            ? 'absolute top-8 bottom-0 left-4 w-0.5 -translate-x-1/2'
            : 'mt-4 h-0.5 flex-1',
        )}
      />
    );

    const label = (
      <span className={cn('flex flex-col', isVertical ? 'pb-8' : 'mt-2')}>
        <span
          className={cn(
            'steps__title text-sm font-medium',
            status === 'upcoming' ? 'text-muted-foreground' : 'text-foreground',
          )}
        >
          {title}
        </span>
        {description ? (
          <span className="steps__description text-xs text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    );

    return (
      <li
        ref={ref}
        aria-current={status === 'current' ? 'step' : undefined}
        data-status={status}
        className={cn(
          'steps__item relative',
          isVertical ? 'flex gap-3' : 'flex flex-1 flex-col',
          isLast && !isVertical && 'flex-none',
          className,
        )}
        {...props}
      >
        {isVertical ? (
          <>
            {connector}
            <span className="relative flex flex-col items-center">{marker}</span>
            {clickable ? (
              <button
                type="button"
                onClick={() => onStepChange?.(index)}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {label}
              </button>
            ) : (
              label
            )}
          </>
        ) : (
          <>
            <span className="flex w-full items-center">
              {marker}
              {isLast ? null : (
                <span
                  aria-hidden="true"
                  className={cn(
                    'steps__connector ml-2 h-0.5 flex-1',
                    status === 'completed' ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}
            </span>
            {clickable ? (
              <button
                type="button"
                onClick={() => onStepChange?.(index)}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {label}
              </button>
            ) : (
              label
            )}
          </>
        )}
      </li>
    );
  },
);
Step.displayName = 'Steps.Item';

type StepsComponent = typeof StepsRoot & {
  Root: typeof StepsRoot;
  Item: typeof Step;
};

export const Steps = Object.assign(StepsRoot, {
  Root: StepsRoot,
  Item: Step,
}) as StepsComponent;
