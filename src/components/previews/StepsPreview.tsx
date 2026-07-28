import { Steps } from '@ailu-ui/react';
import { useState } from 'react';

export function StepsPreview() {
  const [paso, setPaso] = useState(1);
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <Steps current={paso} onStepChange={setPaso}>
        <Steps.Item title="Datos" description="Nombre y contacto" />
        <Steps.Item title="Plan" description="Elige la membresía" />
        <Steps.Item title="Pago" description="Método y factura" />
      </Steps>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPaso((p) => Math.max(0, p - 1))}
          className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
        >
          Anterior
        </button>
        <button
          type="button"
          onClick={() => setPaso((p) => Math.min(2, p + 1))}
          className="rounded-md bg-primary px-3 py-1.5 text-sm text-on-primary"
        >
          Siguiente
        </button>
      </div>

      <Steps current={paso} orientation="vertical" size="sm">
        <Steps.Item title="Datos" description="Nombre y contacto" />
        <Steps.Item title="Plan" description="Elige la membresía" />
        <Steps.Item title="Pago" description="Método y factura" />
      </Steps>
    </div>
  );
}
