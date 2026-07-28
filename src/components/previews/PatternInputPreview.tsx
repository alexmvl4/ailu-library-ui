import { PatternInput } from '@ailu-ui/react';
import { useState } from 'react';

export function PatternInputPreview() {
  const [tel, setTel] = useState('');
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <PatternInput
        label="Teléfono"
        pattern="(##) ####-####"
        onValueChange={(raw) => setTel(raw)}
        description={`Valor crudo: ${tel || '(vacío)'}`}
      />
      <PatternInput label="Tarjeta" pattern="#### #### #### ####" />
      <PatternInput label="RFC" pattern="AAAA######AAA" />
    </div>
  );
}
