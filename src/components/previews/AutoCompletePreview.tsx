import { AutoComplete } from '@ailu-ui/react';
import { useState } from 'react';

const DISCIPLINAS = ['Boxeo', 'MMA', 'BJJ', 'CrossFit', 'Yoga', 'Spinning', 'Funcional'];

export function AutoCompletePreview() {
  const [valor, setValor] = useState('');
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <AutoComplete
        label="Disciplina"
        options={DISCIPLINAS}
        value={valor}
        onValueChange={setValor}
        placeholder="Escribe o elige…"
      />
      <span className="text-sm text-muted-foreground">
        Valor libre: {valor || '(vacío)'}
      </span>
    </div>
  );
}
