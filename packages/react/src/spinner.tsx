import * as React from 'react';
import { cn } from './cn';

/** Tamaño del spinner. */
export type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';

/** Color del spinner. `current` hereda el color del texto contenedor. */
export type SpinnerColor =
  | 'current'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

export interface SpinnerProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  size?: SpinnerSize;
  color?: SpinnerColor;
  /** Etiqueta accesible. Se omite si el spinner es puramente decorativo. */
  label?: string;
}

const sizes: Record<SpinnerSize, string> = {
  sm: 'spinner--sm size-4 border-2',
  md: 'spinner--md size-5 border-2',
  lg: 'spinner--lg size-6 border-[3px]',
  xl: 'spinner--xl size-8 border-[3px]',
};

const colors: Record<SpinnerColor, string> = {
  current: 'spinner--current text-current',
  accent: 'spinner--accent text-primary',
  success: 'spinner--success text-success',
  warning: 'spinner--warning text-warning',
  danger: 'spinner--danger text-destructive',
};

/**
 * Indicador de carga para estados pendientes.
 *
 * El giro se dibuja con un borde parcialmente transparente en vez de un SVG:
 * hereda `currentColor`, así que `color="current"` funciona dentro de cualquier
 * contenedor sin pasar el color a mano.
 */
export const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, size = 'md', color = 'accent', label, ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      data-size={size}
      data-color={color}
      className={cn('spinner inline-flex', className)}
      {...props}
    >
      <span
        className={cn(
          'block animate-spin rounded-full border-current border-t-transparent',
          // `motion-reduce`: sin animación el anillo quedaría estático y sin
          // significado, así que se atenúa en lugar de girar.
          'motion-reduce:animate-none motion-reduce:opacity-60',
          sizes[size],
          colors[color],
        )}
      />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  ),
);
Spinner.displayName = 'Spinner';
