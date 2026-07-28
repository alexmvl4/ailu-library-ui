import * as React from 'react';
import { Button, type ButtonProps } from './button';

export interface DestructiveButtonProps
  extends Omit<ButtonProps, 'variant'> {
  /** `soft` baja el énfasis cuando la acción no es la principal de la vista. */
  emphasis?: 'solid' | 'soft';
}

/**
 * Botón para acciones que destruyen datos (borrar, cancelar una membresía).
 *
 * Envoltorio semántico sobre `Button`: nombrar la intención en el componente
 * evita que una acción irreversible acabe con el color equivocado por descuido.
 */
export const DestructiveButton = React.forwardRef<
  HTMLButtonElement,
  DestructiveButtonProps
>(({ emphasis = 'solid', ...props }, ref) => (
  <Button
    ref={ref}
    variant={emphasis === 'soft' ? 'danger-soft' : 'danger'}
    data-destructive="true"
    {...props}
  />
));
DestructiveButton.displayName = 'DestructiveButton';
