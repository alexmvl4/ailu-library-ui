import { TagGroup } from '@ailu-ui/react';
import { useState } from 'react';

const DISCIPLINAS = ['Boxeo', 'MMA', 'BJJ', 'CrossFit', 'Yoga'];

export function TagPreview() {
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set(['Boxeo']));
  const [activos, setActivos] = useState(DISCIPLINAS);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <TagGroup
        label="Disciplinas (selección múltiple)"
        selectionMode="multiple"
        selectedKeys={seleccion}
        onSelectionChange={setSeleccion}
      >
        <TagGroup.List>
          {DISCIPLINAS.map((d) => (
            <TagGroup.Tag key={d} id={d}>
              {d}
            </TagGroup.Tag>
          ))}
        </TagGroup.List>
      </TagGroup>

      <TagGroup
        label="Descartables"
        variant="surface"
        onRemove={(keys) =>
          setActivos((prev) => prev.filter((d) => !keys.has(d)))
        }
      >
        <TagGroup.List renderEmptyState={() => (
          <span className="text-sm text-muted-foreground">Sin etiquetas.</span>
        )}>
          {activos.map((d) => (
            <TagGroup.Tag key={d} id={d}>
              {d}
            </TagGroup.Tag>
          ))}
        </TagGroup.List>
      </TagGroup>
    </div>
  );
}
