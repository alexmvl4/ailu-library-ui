import { DebounceInput } from '@ailu-ui/react';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function DebounceInputPreview() {
  const [tecleado, setTecleado] = useState('');
  const [emitido, setEmitido] = useState('');

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <DebounceInput
        placeholder="Buscar socio…"
        startContent={<Search size={16} />}
        showPendingIndicator
        delay={500}
        onValueChange={setTecleado}
        onDebouncedChange={setEmitido}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Tecleado</dt>
        <dd className="text-foreground">{tecleado || '—'}</dd>
        <dt className="text-muted-foreground">Emitido</dt>
        <dd className="text-foreground">{emitido || '—'}</dd>
      </dl>
    </div>
  );
}
