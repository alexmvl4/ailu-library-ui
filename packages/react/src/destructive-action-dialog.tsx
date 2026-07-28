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
import { DestructiveButton } from './destructive-button';
import { Input } from './input';
import { StatusIcon } from './status-icon';
import { cn } from './cn';

export interface DestructiveActionDialogProps {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Consecuencias concretas de la acción, en lista. */
  consequences?: readonly React.ReactNode[];
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  isPending?: boolean;
  /**
   * Exige escribir este texto exacto para habilitar la confirmación.
   * Reservado para lo verdaderamente irreversible: obliga a leer qué se borra.
   */
  confirmationText?: string;
  /** Etiqueta del campo de confirmación. */
  confirmationLabel?: React.ReactNode;
  trigger?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Confirmación de una acción que destruye datos.
 *
 * Se separa de `ConfirmActionDialog` a propósito: aquí el botón es rojo, el
 * foco inicial va a Cancelar y opcionalmente se exige teclear un texto, para
 * que no baste con pulsar Enter por inercia.
 */
export function DestructiveActionDialog({
  isOpen,
  defaultOpen,
  onOpenChange,
  title,
  description,
  consequences,
  confirmLabel = 'Eliminar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
  isPending = false,
  confirmationText,
  confirmationLabel,
  trigger,
  className,
  children,
}: DestructiveActionDialogProps) {
  const isControlled = isOpen !== undefined;
  const [internal, setInternal] = React.useState(defaultOpen ?? false);
  const open = isControlled ? isOpen : internal;
  const [typed, setTyped] = React.useState('');
  const [busy, setBusy] = React.useState(false);

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternal(next);
    onOpenChange?.(next);
  };

  // El texto tecleado se limpia al cerrar: si no, reabrir el diálogo dejaría la
  // confirmación ya satisfecha de la vez anterior.
  React.useEffect(() => {
    if (!open) setTyped('');
  }, [open]);

  const matches = !confirmationText || typed.trim() === confirmationText;
  const pending = isPending || busy;

  const handleConfirm = async () => {
    if (!matches) return;
    try {
      setBusy(true);
      await onConfirm?.();
      setOpen(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger}
      <DialogContent className={cn('destructive-action-dialog max-w-md', className)}>
        <DialogHeader>
          <div className="flex items-start gap-3">
            <StatusIcon status="danger" variant="soft" size="lg" />
            <div className="flex flex-col gap-1">
              <DialogTitle>{title}</DialogTitle>
              {description ? (
                <DialogDescription>{description}</DialogDescription>
              ) : null}
            </div>
          </div>
        </DialogHeader>

        {consequences?.length ? (
          <ul className="destructive-action-dialog__consequences mb-4 flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {consequences.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ) : null}

        {children}

        {confirmationText ? (
          <div className="mb-2 flex flex-col gap-1">
            <Input
              label={
                (confirmationLabel as string) ??
                `Escribe "${confirmationText}" para confirmar`
              }
              value={typed}
              onValueChange={setTyped}
              placeholder={confirmationText}
              autoComplete="off"
            />
          </div>
        ) : null}

        <DialogFooter>
          {/* Cancelar va primero para que reciba el foco inicial: ante la duda,
              la tecla Enter no debe disparar la acción irreversible. */}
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
          <DestructiveButton
            size="sm"
            isPending={pending}
            isDisabled={!matches}
            onPress={handleConfirm}
          >
            {confirmLabel}
          </DestructiveButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
