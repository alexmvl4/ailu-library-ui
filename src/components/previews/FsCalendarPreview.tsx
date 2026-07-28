import { FsCalendar, type FsEvent } from '@ailu-ui/react';
import { useState } from 'react';

const EVENTOS: FsEvent[] = [
  { id: '1', title: 'Boxeo', date: '2026-08-03', startTime: '07:00', color: 'accent' },
  { id: '2', title: 'MMA', date: '2026-08-03', startTime: '19:00', color: 'danger' },
  { id: '3', title: 'Yoga', date: '2026-08-03', startTime: '20:30', color: 'success' },
  { id: '4', title: 'CrossFit', date: '2026-08-03', startTime: '21:00', color: 'warning' },
  { id: '5', title: 'BJJ', date: '2026-08-05', startTime: '10:00', color: 'accent' },
  { id: '6', title: 'Spinning', date: '2026-08-12', startTime: '18:00', isCancelled: true },
  { id: '7', title: 'Funcional', date: '2026-08-19', startTime: '08:00', color: 'success' },
];

export function FsCalendarPreview() {
  const [ultimo, setUltimo] = useState<string | null>(null);
  return (
    <div className="flex w-full flex-col gap-3">
      <FsCalendar
        events={EVENTOS}
        defaultValue="2026-08-03"
        onEventClick={(e) => setUltimo(`${e.title} · ${e.date}`)}
        onDayClick={(d) => setUltimo(`Día ${d}`)}
      />
      <span className="text-sm text-muted-foreground">
        {ultimo ? `Último clic: ${ultimo}` : 'Haz clic en un evento o un día.'}
      </span>
    </div>
  );
}
