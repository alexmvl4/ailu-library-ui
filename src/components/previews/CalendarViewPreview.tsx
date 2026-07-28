import { CalendarView, type CalendarViewEvent } from '@ailu-ui/react';

const EVENTOS: CalendarViewEvent[] = [
  { id: '1', title: 'Boxeo', date: '2026-08-03', time: '07:00', color: 'accent' },
  { id: '2', title: 'MMA', date: '2026-08-03', time: '19:00', color: 'danger' },
  { id: '3', title: 'Yoga', date: '2026-08-03', time: '20:30', color: 'success' },
  { id: '4', title: 'BJJ', date: '2026-08-06', time: '10:00', color: 'accent' },
  { id: '5', title: 'Evaluación física', date: '2026-08-14', color: 'warning' },
];

export function CalendarViewPreview() {
  return <CalendarView events={EVENTOS} defaultValue="2026-08-03" />;
}
