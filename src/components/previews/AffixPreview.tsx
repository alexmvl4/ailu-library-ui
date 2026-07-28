import { Affix, StatusTag } from '@ailu-ui/react';
import { useState } from 'react';

export function AffixPreview() {
  const [fijado, setFijado] = useState(false);

  return (
    <div className="h-64 w-full max-w-md overflow-y-auto rounded-2xl border border-border">
      <div className="p-4 pb-0">
        <p className="text-sm text-muted-foreground">Desplaza hacia abajo.</p>
      </div>
      <Affix
        onAffixChange={setFijado}
        affixedClassName="shadow-md"
        className="border-y border-border bg-card px-4 py-2"
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Encabezado fijable</span>
          <StatusTag status={fijado ? 'active' : 'pending'} label={fijado ? 'Fijado' : 'En flujo'} />
        </div>
      </Affix>
      <div className="p-4">
        {Array.from({ length: 14 }, (_, i) => (
          <p key={i} className="py-2 text-sm text-foreground">Fila {i + 1}</p>
        ))}
      </div>
    </div>
  );
}
