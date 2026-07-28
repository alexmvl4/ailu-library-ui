import * as React from 'react';
import { Button, type ButtonProps } from './button';

export interface IconButtonProps extends Omit<ButtonProps, 'isIconOnly'> {
  /**
   * Nombre accesible. Obligatorio: al no haber texto visible, sin él el botón
   * queda anónimo para lectores de pantalla.
   */
  'aria-label': string;
}

/**
 * Botón que solo contiene un icono.
 *
 * Envoltorio sobre `Button` con `isIconOnly` fijo y `aria-label` obligatorio en
 * el tipo: convierte en error de compilación el olvido más común de este patrón.
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = 'ghost', size = 'md', ...props }, ref) => (
    <Button ref={ref} isIconOnly variant={variant} size={size} {...props} />
  ),
);
IconButton.displayName = 'IconButton';
