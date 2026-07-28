import { Button, Input, SubmitStatusOverlay, type SubmitStatus } from '@ailu-ui/react';
import { useState } from 'react';

export function SubmitStatusOverlayPreview() {
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const run = (final: SubmitStatus) => {
    setStatus('submitting');
    setTimeout(() => setStatus(final), 1200);
  };

  return (
    <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-4">
      <SubmitStatusOverlay status={status} onDone={() => setStatus('idle')} />
      <div className="flex flex-col gap-3">
        <Input label="Nombre del socio" defaultValue="Ana Ruiz" />
        <div className="flex gap-2">
          <Button size="sm" onPress={() => run('success')}>Guardar</Button>
          <Button size="sm" variant="outline" onPress={() => run('error')}>
            Simular error
          </Button>
        </div>
      </div>
    </div>
  );
}
