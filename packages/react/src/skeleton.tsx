import * as React from 'react';
import { cn } from './cn';

/** Tipo de animación del placeholder. */
export type SkeletonAnimation = 'shimmer' | 'pulse' | 'none';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  animationType?: SkeletonAnimation;
}

/**
 * Placeholder de carga que reserva el espacio del contenido real.
 *
 * `shimmer` usa un degradado desplazándose con `background-position`, no un
 * pseudo-elemento animado: así funciona sobre cualquier forma sin necesitar
 * `overflow-hidden` en el contenedor.
 */
export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, animationType = 'shimmer', style, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      data-animation={animationType}
      className={cn(
        'skeleton rounded-md bg-muted',
        animationType === 'pulse' && 'skeleton--pulse animate-pulse',
        animationType === 'shimmer' &&
          'skeleton--shimmer bg-[linear-gradient(90deg,var(--muted)_0%,color-mix(in_srgb,var(--foreground)_10%,var(--muted))_50%,var(--muted)_100%)] bg-[length:200%_100%] motion-safe:animate-[skeleton-shimmer_1.4s_ease-in-out_infinite]',
        'motion-reduce:animate-none',
        className,
      )}
      style={style}
      {...props}
    />
  ),
);
Skeleton.displayName = 'Skeleton';
