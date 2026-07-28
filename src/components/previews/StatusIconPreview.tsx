import { StatusIcon } from '@ailu-ui/react';

const ESTADOS = ['success', 'warning', 'danger', 'info', 'neutral'] as const;

export function StatusIconPreview() {
  return (
    <div className="flex flex-col gap-6">
      {(['soft', 'solid', 'plain'] as const).map((variant) => (
        <div key={variant} className="flex items-center gap-4">
          <span className="w-12 text-xs text-muted-foreground">{variant}</span>
          {ESTADOS.map((status) => (
            <StatusIcon key={status} status={status} variant={variant} label={status} />
          ))}
        </div>
      ))}
      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-muted-foreground">tamaños</span>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <StatusIcon key={size} size={size} status="success" label={`Tamaño ${size}`} />
        ))}
      </div>
    </div>
  );
}
