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
import { cn } from './cn';

export type ModalShellSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalShellProps {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  size?: ModalShellSize;
  /** Pie personalizado. Sustituye a los botones por defecto. */
  footer?: React.ReactNode;
  /** Texto del botón de confirmación. Si se omite, no se renderiza. */
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  /** Bloquea el pie y muestra spinner mientras se resuelve `onConfirm`. */
  isPending?: boolean;
  isConfirmDisabled?: boolean;
  /** Elemento que abre el modal. Se envuelve en el trigger del Dialog. */
  trigger?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

const sizes: Record<ModalShellSize, string> = {
  sm: 'modal-shell--sm max-w-sm',
  md: 'modal-shell--md max-w-md',
  lg: 'modal-shell--lg max-w-lg',
  xl: 'modal-shell--xl max-w-2xl',
};

/**
 * Modal con la estructura completa ya montada: encabezado, cuerpo y pie con
 * los botones de cancelar y confirmar.
 *
 * Frente a `Dialog` —que solo aporta las piezas— aquí basta con pasar título y
 * contenido, y el pie se arma solo a partir de las etiquetas.
 */
export function ModalShell({
  isOpen,
  defaultOpen,
  onOpenChange,
  title,
  description,
  size = 'md',
  footer,
  confirmLabel,
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
  isPending = false,
  isConfirmDisabled = false,
  trigger,
  className,
  children,
}: ModalShellProps) {
  const isControlled = isOpen !== undefined;
  const [internal, setInternal] = React.useState(defaultOpen ?? false);
  const open = isControlled ? isOpen : internal;
  // Cubre el caso de un `onConfirm` asíncrono sin que el consumidor tenga que
  // llevar su propio estado de envío.
  const [busy, setBusy] = React.useState(false);

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternal(next);
    onOpenChange?.(next);
  };

  const handleConfirm = async () => {
    if (!onConfirm) {
      setOpen(false);
      return;
    }
    try {
      setBusy(true);
      await onConfirm();
      setOpen(false);
    } finally {
      setBusy(false);
    }
  };

  const pending = isPending || busy;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger}
      <DialogContent className={cn(sizes[size], 'modal-shell', className)}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>

        {children ? <div className="modal-shell__body">{children}</div> : null}

        {footer ?? (
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              isDisabled={pending}
              onPress={() => {
                onCancel?.();
                setOpen(false);
              }}
            >
              {cancelLabel}
            </Button>
            {confirmLabel ? (
              <Button
                size="sm"
                isPending={pending}
                isDisabled={isConfirmDisabled}
                onPress={handleConfirm}
              >
                {confirmLabel}
              </Button>
            ) : null}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
