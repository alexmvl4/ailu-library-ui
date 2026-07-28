import { Calendar } from '@ailu-ui/react';
import { useState } from 'react';

export function CalendarPreview() {
  const [fecha, setFecha] = useState<string | string[] | null>('2026-08-12');
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar value={fecha} onChange={setFecha} aria-label="Fecha de la clase" />
      <span className="text-sm text-muted-foreground">
        {fecha ? `Seleccionado: ${fecha}` : 'Sin fecha seleccionada'}
      </span>
    </div>
  );
}
