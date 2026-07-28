import { Button, ConfirmDialog } from '@ailu-ui/react';
import { useState } from 'react';

export function ConfirmDialogPreview() {
  const [tipo, setTipo] = useState<'warning' | 'danger' | null>(null);

  return (
    <div className="flex items-center gap-3">
      <Button size="sm" onPress={() => setTipo('warning')}>Aviso</Button>
      <Button size="sm" variant="danger" onPress={() => setTipo('danger')}>
        Destructivo
      </Button>

      <ConfirmDialog
        isOpen={tipo !== null}
        onClose={() => setTipo(null)}
        type={tipo ?? 'warning'}
        title={tipo === 'danger' ? '¿Eliminar la clase?' : '¿Reprogramar la clase?'}
        confirmText={tipo === 'danger' ? 'Eliminar' : 'Reprogramar'}
        onConfirm={() => new Promise((r) => setTimeout(r, 700))}
      >
        {tipo === 'danger'
          ? 'Se cancelarán las 14 reservas asociadas.'
          : 'Se notificará a los socios inscritos.'}
      </ConfirmDialog>
    </div>
  );
}
