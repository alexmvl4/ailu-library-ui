import { GrowShrinkValue } from '@ailu-ui/react';

export function GrowShrinkValuePreview() {
  return (
    <div className="flex flex-col gap-4 text-sm">
      <div className="flex items-center gap-6">
        <GrowShrinkValue value={12.4} suffix="%" />
        <GrowShrinkValue value={-3.8} suffix="%" />
        <GrowShrinkValue value={0} suffix="%" />
      </div>
      <div className="flex items-center gap-6">
        <span className="text-muted-foreground">invertido (bajas):</span>
        <GrowShrinkValue value={8.2} suffix="%" inverted />
        <GrowShrinkValue value={-5.1} suffix="%" inverted />
      </div>
      <div className="flex items-center gap-6">
        <span className="text-muted-foreground">sin icono:</span>
        <GrowShrinkValue value={4.5} suffix="%" showIcon={false} />
        <GrowShrinkValue value={1200} prefix="$" precision={0} />
      </div>
    </div>
  );
}
