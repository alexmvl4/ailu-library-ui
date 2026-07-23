import { ToastProvider, useToast } from '@ailu-ui/react';
import { Button } from '@ailu-ui/react';

function ToastButtons() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() =>
          toast({
            title: 'Asistencia registrada',
            description: 'Bienvenida al gym, Ana.',
            variant: 'success',
          })
        }
      >
        Éxito
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Membresía por vencer',
            description: 'Renueva en los próximos 3 días.',
            variant: 'warning',
          })
        }
      >
        Aviso
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast({ title: 'Pago rechazado', variant: 'destructive' })
        }
      >
        Error
      </Button>
    </div>
  );
}

export function ToastPreview() {
  return (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  );
}
