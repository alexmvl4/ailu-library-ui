import { CustomFormatInput } from '@ailu-ui/react';
import { useState } from 'react';

export function CustomFormatInputPreview() {
  const [raw, setRaw] = useState('123456');

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <CustomFormatInput
        label="Folio interno"
        value={raw}
        onValueChange={setRaw}
        // Formato propio: agrupa de tres en tres con guiones.
        format={(v) => (v.match(/.{1,3}/g) ?? []).join('-')}
        parse={(v) => v.replace(/\D/g, '').slice(0, 9)}
        description="Al enfocar se muestra el valor crudo."
      />
      <span className="text-sm text-muted-foreground">Crudo: {raw || '(vacío)'}</span>
    </div>
  );
}
