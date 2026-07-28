import { IconButton } from '@ailu-ui/react';
import { Bell, Pencil, Search, Trash2 } from 'lucide-react';

export function IconButtonPreview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        <IconButton aria-label="Buscar"><Search size={16} /></IconButton>
        <IconButton aria-label="Notificaciones" variant="outline"><Bell size={16} /></IconButton>
        <IconButton aria-label="Editar" variant="secondary"><Pencil size={16} /></IconButton>
        <IconButton aria-label="Eliminar" variant="danger"><Trash2 size={16} /></IconButton>
      </div>
      <div className="flex items-center gap-2">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <IconButton key={size} size={size} aria-label={`Editar (${size})`} variant="outline">
            <Pencil size={16} />
          </IconButton>
        ))}
        <IconButton aria-label="Guardando" isPending />
        <IconButton aria-label="Deshabilitado" isDisabled><Pencil size={16} /></IconButton>
      </div>
    </div>
  );
}
