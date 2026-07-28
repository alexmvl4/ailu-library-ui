import { RangeCalendar } from '@ailu-ui/react';
import { useState } from 'react';

export function RangeCalendarPreview() {
  const [rango, setRango] = useState<{ start: string | null; end: string | null }>({
    start: '2026-08-10',
    end: '2026-08-18',
  });
  return (
    <div className="flex flex-col items-center gap-3">
      <RangeCalendar value={rango} onChange={setRango} aria-label="Periodo de la membresía" />
      <span className="text-sm text-muted-foreground">
        {rango.start && rango.end ? `${rango.start} → ${rango.end}` : 'Elige el rango'}
      </span>
    </div>
  );
}
