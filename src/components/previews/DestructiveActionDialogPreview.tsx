import { DestructiveActionDialog, DestructiveButton, DialogTrigger } from '@ailu-ui/react';

export function DestructiveActionDialogPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <DestructiveActionDialog
        title="Eliminar socio"
        description="Esta acción no se puede deshacer."
        consequences={[
          'Se borrará su historial de asistencias.',
          'Se cancelarán sus reservas futuras.',
          'Los pagos registrados se conservan por normativa fiscal.',
        ]}
        confirmLabel="Eliminar socio"
        trigger={
          <DialogTrigger asChild>
            <DestructiveButton>Eliminar socio</DestructiveButton>
          </DialogTrigger>
        }
      />

      <DestructiveActionDialog
        title="Eliminar la sucursal Centro"
        description="Se perderán todos los datos asociados."
        confirmationText="Centro"
        confirmLabel="Eliminar sucursal"
        trigger={
          <DialogTrigger asChild>
            <DestructiveButton emphasis="soft">Con confirmación escrita</DestructiveButton>
          </DialogTrigger>
        }
      />
    </div>
  );
}
