import { TimeInput } from '@ailu-ui/react';
import { useState } from 'react';

export function TimeInputPreview() {
  const [hora, setHora] = useState<string | null>('07:30');
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <TimeInput
        label="Hora de la clase"
        value={hora}
        onValueChange={setHora}
        description="Usa las flechas ↑ ↓ o escribe directamente."
      />
      <TimeInput label="Formato 12 h" hourCycle={12} defaultValue="18:45" />
      <TimeInput label="Con segundos" withSeconds defaultValue="00:45:30" />
    </div>
  );
}
