import { NumericInput } from '@ailu-ui/react';
import { useState } from 'react';

export function NumericInputPreview() {
  const [precio, setPrecio] = useState<number | null>(1250.5);
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <NumericInput
        label="Precio del plan"
        value={precio}
        onValueChange={setPrecio}
        prefix="$ "
        suffix=" MXN"
        description={`Valor emitido: ${precio ?? 'null'}`}
      />
      <NumericInput label="Cupo máximo" defaultValue={30} precision={0} min={0} max={200} />
    </div>
  );
}
