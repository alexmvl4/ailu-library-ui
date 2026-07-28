import { Avatar, EntityAutoComplete, type EntityOption } from '@ailu-ui/react';
import { useState } from 'react';

const SOCIOS: EntityOption[] = [
  { id: '1', label: 'Ana Ruiz', description: 'ana@gimnasio.mx · Premium' },
  { id: '2', label: 'Luis Márquez', description: 'luis@gimnasio.mx · Básico' },
  { id: '3', label: 'Sofía Cano', description: 'sofia@gimnasio.mx · Premium' },
  { id: '4', label: 'Diego Peña', description: 'diego@gimnasio.mx · Vencida', isDisabled: true },
];

export function EntityAutoCompletePreview() {
  const [socio, setSocio] = useState<EntityOption | null>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <EntityAutoComplete
        label="Buscar socio"
        placeholder="Nombre o correo…"
        options={SOCIOS.map((s) => ({
          ...s,
          icon: <Avatar size="sm" fallback={s.label[0]} />,
        }))}
        value={socio}
        onSelect={setSocio}
      />
      <span className="text-sm text-muted-foreground">
        {socio ? `Seleccionado: ${socio.label}` : 'Sin selección'}
      </span>
    </div>
  );
}
