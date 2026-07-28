import { ScrollBar } from '@ailu-ui/react';

const CLASES = [
  'Boxeo 07:00', 'MMA 08:30', 'BJJ 10:00', 'CrossFit 12:00', 'Yoga 17:00',
  'Boxeo 18:30', 'MMA 19:00', 'Funcional 20:00', 'Spinning 20:30',
];

export function ScrollBarPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <ScrollBar className="h-40 rounded-2xl border border-border bg-card p-3" size={32}>
        <ul className="flex flex-col gap-2">
          {CLASES.map((c) => (
            <li key={c} className="rounded-lg bg-muted px-3 py-2 text-sm text-foreground">
              {c}
            </li>
          ))}
        </ul>
      </ScrollBar>

      <ScrollBar orientation="horizontal" hideScrollBar className="w-full" size={28}>
        <div className="flex gap-2 pb-1">
          {CLASES.map((c) => (
            <span key={c} className="shrink-0 rounded-full bg-muted px-3 py-1.5 text-sm text-foreground">
              {c}
            </span>
          ))}
        </div>
      </ScrollBar>
    </div>
  );
}
