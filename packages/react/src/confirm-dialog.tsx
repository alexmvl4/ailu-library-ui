import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';
import { Button } from './button';
import { StatusIcon, type StatusIconStatus } from './status-icon';
import { cn } from './cn';

export type ConfirmDialogType = 'info' | 'success' | 'warning' | 'danger';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void | Promise<void>;
  type?: ConfirmDialogType;
  title: React.ReactNode;
  /** Cuerpo del mensaje. */
  children?: React.ReactNode;
  confirmText?: React.ReactNode;
  cancelText?: React.ReactNode;
  isPending?: boolean;
  /** Oculta el botón de cancelar: el diálogo pasa a ser un aviso. */
  hideCancel?: boolean;
  className?: string;
}

const icons: Record<ConfirmDialogType, StatusIconStatus> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
};

/**
 * Diálogo de confirmación **controlado**, con el estado de apertura fuera.
 *
 * Es la diferencia con `ConfirmActionDialog`, que lleva su propio trigger: éste
 * encaja donde la confirmación se dispara desde lógica —una fila de tabla, un
 * guardado condicional— y no desde un botón concreto del árbol.
 */
export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  type = 'warning',
  title,
  children,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  isPending = false,
  hideCancel = false,
  className,
}: ConfirmDialogProps) {
  const [busy, setBusy] = React.useState(false);
  const pending = isPending || busy;

  const handleConfirm = async () => {
    try {
      setBusy(true);
      await onConfirm?.();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className={cn('confirm-dialog max-w-sm', className)}>
        <DialogHeader>
          <div className="flex items-start gap-3">
            <StatusIcon status={icons[type]} variant="soft" size="lg" />
            <div className="flex flex-col gap-1">
              <DialogTitle>{title}</DialogTitle>
              {children ? <DialogDescription>{children}</DialogDescription> : null}
            </div>
          </div>
        </DialogHeader>

        <DialogFooter>
          {hideCancel ? null : (
            <Button variant="outline" size="sm" isDisabled={pending} onPress={onClose}>
              {cancelText}
            </Button>
          )}
          <Button
            size="sm"
            variant={type === 'danger' ? 'danger' : 'primary'}
            isPending={pending}
            onPress={handleConfirm}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
