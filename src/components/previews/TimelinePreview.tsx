import { Timeline } from '@ailu-ui/react';

export function TimelinePreview() {
  return (
    <Timeline className="w-full max-w-sm">
      <Timeline.Item
        time="Hoy, 07:15"
        title="Check-in en recepción"
        description="Clase de boxeo con Ana."
        color="accent"
      />
      <Timeline.Item
        time="Ayer, 19:40"
        title="Pago de membresía"
        description="Plan Premium · $1,200 MXN"
        color="success"
      />
      <Timeline.Item
        time="12 jul"
        title="Evaluación física"
        description="Pendiente de firma del entrenador."
        color="warning"
      />
      <Timeline.Item
        time="01 jul"
        title="Alta como socio"
        color="default"
      />
    </Timeline>
  );
}
