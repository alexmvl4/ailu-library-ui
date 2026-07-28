import { AbbreviateNumber } from '@ailu-ui/react';

const VALORES = [842, 12400, 1250000, 3400000000, -8600];

export function AbbreviateNumberPreview() {
  return (
    <div className="flex flex-col gap-2 text-sm">
      {VALORES.map((v) => (
        <div key={v} className="flex items-center gap-4">
          <span className="w-32 text-right text-muted-foreground tabular-nums">
            {v.toLocaleString('es-MX')}
          </span>
          <span className="text-muted-foreground">→</span>
          <AbbreviateNumber value={v} className="w-20 font-medium text-foreground" />
        </div>
      ))}
      <div className="mt-2 flex items-center gap-4">
        <span className="w-32 text-right text-muted-foreground">con prefijo</span>
        <span className="text-muted-foreground">→</span>
        <AbbreviateNumber value={1250000} prefix="$" className="font-medium text-foreground" />
      </div>
    </div>
  );
}
