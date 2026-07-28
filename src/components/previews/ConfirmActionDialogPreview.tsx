import { Button, ConfirmActionDialog, DialogTrigger } from '@ailu-ui/react';
import { useState } from 'react';

export function ConfirmActionDialogPreview() {
  const [enviado, setEnviado] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <ConfirmActionDialog
        title="¿Enviar el recordatorio?"
        description="Se enviará por correo a 42 socios con pago pendiente."
        confirmLabel="Enviar"
        onConfirm={() => setEnviado(true)}
        trigger={
          <DialogTrigger asChild>
            <Button>Enviar recordatorio</Button>
          </DialogTrigger>
        }
      />
      {enviado ? (
        <span className="text-sm text-muted-foreground">Recordatorio enviado.</span>
      ) : null}
    </div>
  );
}
