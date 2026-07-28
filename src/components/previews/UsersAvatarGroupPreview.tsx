import { UsersAvatarGroup } from '@ailu-ui/react';
import { useState } from 'react';

const SOCIOS = [
  { id: '1', name: 'Ana Ruiz' },
  { id: '2', name: 'Luis Márquez' },
  { id: '3', name: 'Sofía Cano' },
  { id: '4', name: 'Diego Peña' },
  { id: '5', name: 'Marta Solís' },
  { id: '6', name: 'Iván Torres' },
];

export function UsersAvatarGroupPreview() {
  const [ultimo, setUltimo] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-4">
      <UsersAvatarGroup users={SOCIOS} max={4} onSelect={(u) => setUltimo(u.name)} />
      <UsersAvatarGroup users={SOCIOS.slice(0, 3)} size="md" showTooltip={false} />
      <span className="text-sm text-muted-foreground">
        {ultimo ? `Seleccionado: ${ultimo}` : 'Pasa el cursor o haz clic en un avatar.'}
      </span>
    </div>
  );
}
