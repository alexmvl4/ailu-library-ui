import * as React from 'react';
import { Card, type CardProps } from './card';
import { cn } from './cn';

export interface AdaptiveCardProps extends CardProps {
  /** Quita borde, fondo y sombra: la tarjeta desaparece y queda el contenido. */
  bodyOnly?: boolean;
  /** Elimina el padding interno. */
  noPadding?: boolean;
  /** Densidad del padding. */
  density?: 'compact' | 'normal' | 'comfortable';
}

const densities: Record<NonNullable<AdaptiveCardProps['density']>, string> = {
  compact: 'adaptive-card--compact p-3 gap-2',
  normal: 'adaptive-card--normal p-4 gap-3',
  comfortable: 'adaptive-card--comfortable p-6 gap-4',
};

/**
 * Tarjeta que puede renunciar a su propia superficie.
 *
 * `bodyOnly` permite reutilizar la misma pantalla dentro y fuera de una
 * tarjeta —por ejemplo en un panel y dentro de un modal— sin duplicar el
 * marcado ni acabar con una tarjeta anidada en otra.
 */
export const AdaptiveCard = React.forwardRef<HTMLDivElement, AdaptiveCardProps>(
  (
    { className, bodyOnly = false, noPadding = false, density = 'normal', ...props },
    ref,
  ) => (
    <Card
      ref={ref}
      variant={bodyOnly ? 'transparent' : props.variant}
      data-body-only={bodyOnly || undefined}
      className={cn(
        'adaptive-card',
        noPadding ? 'p-0' : densities[density],
        bodyOnly && 'rounded-none border-none bg-transparent p-0 shadow-none',
        className,
      )}
      {...props}
    />
  ),
);
AdaptiveCard.displayName = 'AdaptiveCard';
