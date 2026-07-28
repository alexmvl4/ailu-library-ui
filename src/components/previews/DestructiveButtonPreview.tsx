import { DestructiveButton } from '@ailu-ui/react';
import { Trash2 } from 'lucide-react';

export function DestructiveButtonPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <DestructiveButton>Eliminar socio</DestructiveButton>
      <DestructiveButton emphasis="soft">Cancelar membresía</DestructiveButton>
      <DestructiveButton size="sm"><Trash2 size={14} /> Borrar</DestructiveButton>
      <DestructiveButton isPending>Eliminando…</DestructiveButton>
      <DestructiveButton isDisabled>Sin permiso</DestructiveButton>
    </div>
  );
}
