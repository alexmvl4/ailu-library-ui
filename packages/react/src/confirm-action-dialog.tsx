import * as React from 'react';
import { ModalShell, type ModalShellProps } from './modal-shell';

export interface ConfirmActionDialogProps
  extends Omit<ModalShellProps, 'confirmLabel' | 'footer'> {
  confirmLabel?: React.ReactNode;
}

/**
 * Confirmación de una acción reversible ("¿Enviar el recordatorio?").
 *
 * Para acciones que destruyen datos usa `DestructiveActionDialog`: aquélla
 * pide una confirmación más fuerte y pinta el botón en rojo.
 */
export function ConfirmActionDialog({
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  size = 'sm',
  ...props
}: ConfirmActionDialogProps) {
  return (
    <ModalShell
      confirmLabel={confirmLabel}
      cancelLabel={cancelLabel}
      size={size}
      {...props}
    />
  );
}
