import { Button, DialogTrigger, ModalShell } from '@ailu-ui/react';

export function ModalShellPreview() {
  return (
    <ModalShell
      title="Reprogramar clase"
      description="Se notificará a los 14 socios inscritos."
      confirmLabel="Reprogramar"
      onConfirm={() => new Promise((r) => setTimeout(r, 900))}
      trigger={
        <DialogTrigger asChild>
          <Button>Reprogramar</Button>
        </DialogTrigger>
      }
    >
      <p className="text-sm text-muted-foreground">
        La clase de Boxeo del miércoles se moverá al jueves a las 19:00.
      </p>
    </ModalShell>
  );
}
