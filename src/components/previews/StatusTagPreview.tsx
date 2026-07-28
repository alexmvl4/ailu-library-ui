import { StatusTag } from '@ailu-ui/react';

const ESTADOS = ['active', 'pending', 'grace', 'expired', 'suspended', 'cancelled'] as const;

export function StatusTagPreview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {ESTADOS.map((status) => (
          <StatusTag key={status} status={status} />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <StatusTag status="active" size="md" hideDot />
        <StatusTag status="grace" label="Vence en 3 días" />
      </div>
    </div>
  );
}
