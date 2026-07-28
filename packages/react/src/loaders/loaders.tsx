import * as React from 'react';
import { cn } from '../cn';
import { Skeleton } from '../skeleton';

export type LoaderSize = 'sm' | 'md' | 'lg';

const dotSizes: Record<LoaderSize, string> = {
  sm: 'size-1.5',
  md: 'size-2',
  lg: 'size-2.5',
};

export interface DotsLoaderProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: LoaderSize;
  label?: string;
}

/**
 * Tres puntos en secuencia.
 *
 * El desfase va en `animationDelay` sobre la misma animación en vez de en tres
 * keyframes distintos: un solo bloque de CSS sirve para los tres puntos.
 */
export const DotsLoader = React.forwardRef<HTMLSpanElement, DotsLoaderProps>(
  ({ className, size = 'md', label, ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('dots-loader inline-flex items-center gap-1', className)}
      {...props}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            'rounded-full bg-current',
            dotSizes[size],
            'motion-safe:animate-[loader-bounce_1s_ease-in-out_infinite] motion-reduce:opacity-60',
          )}
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  ),
);
DotsLoader.displayName = 'DotsLoader';

export interface BarLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Progreso 0–100. Sin valor, la barra es indeterminada. */
  value?: number;
  /** Fija la barra al borde superior de la ventana. */
  isFixed?: boolean;
  label?: string;
}

/** Barra de progreso superior, al estilo de las cargas de navegación. */
export const BarLoader = React.forwardRef<HTMLDivElement, BarLoaderProps>(
  ({ className, value, isFixed = false, label = 'Cargando', ...props }, ref) => {
    const indeterminate = value === undefined;
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={label}
        aria-valuenow={indeterminate ? undefined : value}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'bar-loader h-0.5 w-full overflow-hidden bg-transparent',
          isFixed && 'fixed inset-x-0 top-0 z-50',
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            'block h-full bg-primary',
            indeterminate
              ? 'w-1/3 motion-safe:animate-[loader-sweep_1.2s_ease-in-out_infinite]'
              : 'transition-[width] duration-200',
          )}
          style={indeterminate ? undefined : { width: `${Math.min(Math.max(value, 0), 100)}%` }}
        />
      </div>
    );
  },
);
BarLoader.displayName = 'BarLoader';

export interface TableSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: number;
  columns?: number;
  /** Dibuja la fila de encabezado. */
  withHeader?: boolean;
}

/** Esqueleto de tabla mientras llegan los datos. */
export const TableSkeleton = React.forwardRef<HTMLDivElement, TableSkeletonProps>(
  ({ className, rows = 5, columns = 4, withHeader = true, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label="Cargando tabla"
      className={cn('table-skeleton w-full overflow-hidden rounded-xl border border-border', className)}
      {...props}
    >
      {withHeader ? (
        <div className="flex gap-3 border-b border-border bg-muted/50 p-3">
          {Array.from({ length: columns }, (_, i) => (
            <Skeleton key={i} className="h-3 flex-1" />
          ))}
        </div>
      ) : null}
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="flex gap-3 border-b border-border p-3 last:border-b-0">
          {Array.from({ length: columns }, (_, c) => (
            // La primera columna más ancha imita el nombre o identificador que
            // suele encabezar cada fila.
            <Skeleton key={c} className="h-3" style={{ flex: c === 0 ? 2 : 1 }} />
          ))}
        </div>
      ))}
    </div>
  ),
);
TableSkeleton.displayName = 'TableSkeleton';

export interface CardSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Incluye una franja para la imagen de cabecera. */
  withMedia?: boolean;
  lines?: number;
}

/** Esqueleto de tarjeta. */
export const CardSkeleton = React.forwardRef<HTMLDivElement, CardSkeletonProps>(
  ({ className, withMedia = false, lines = 3, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label="Cargando tarjeta"
      className={cn('card-skeleton flex flex-col gap-3 rounded-2xl border border-border p-4', className)}
      {...props}
    >
      {withMedia ? <Skeleton className="h-28 w-full rounded-xl" /> : null}
      <Skeleton className="h-4 w-1/2" />
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className="h-3" style={{ width: i === lines - 1 ? '60%' : '100%' }} />
      ))}
    </div>
  ),
);
CardSkeleton.displayName = 'CardSkeleton';
