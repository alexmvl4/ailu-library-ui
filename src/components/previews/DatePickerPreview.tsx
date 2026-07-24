import { useState } from 'react';
import { DatePicker } from '@ailu-ui/react';

export function DatePickerPreview() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <DatePicker
        label="Fecha de inscripción"
        value={value}
        onValueChange={setValue}
        placeholder="Elige una fecha"
      />
      <span className="text-sm text-muted-foreground">
        Seleccionada: {value ?? 'ninguna'}
      </span>
    </div>
  );
}
