import * as React from 'react';
import { IconButton, type IconButtonProps } from './icon-button';

export interface EllipsisButtonProps extends Omit<IconButtonProps, 'aria-label'> {
  /** Nombre accesible. Tiene un valor por defecto razonable. */
  'aria-label'?: string;
  /** Orientación de los puntos. */
  orientation?: 'horizontal' | 'vertical';
}

/**
 * Botón de "más opciones" con los tres puntos.
 *
 * Existe como componente propio para que el icono no se redibuje en cada
 * pantalla: es el disparador estándar de menús contextuales y de fila.
 */
export const EllipsisButton = React.forwardRef<HTMLButtonElement, EllipsisButtonProps>(
  ({ orientation = 'horizontal', ...props }, ref) => (
    <IconButton
      ref={ref}
      aria-label={props['aria-label'] ?? 'Más opciones'}
      {...props}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {orientation === 'vertical' ? (
          <>
            <circle cx="12" cy="5" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="12" cy="19" r="1.6" />
          </>
        ) : (
          <>
            <circle cx="5" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="19" cy="12" r="1.6" />
          </>
        )}
      </svg>
    </IconButton>
  ),
);
EllipsisButton.displayName = 'EllipsisButton';
