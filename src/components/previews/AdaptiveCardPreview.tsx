import { AdaptiveCard } from '@ailu-ui/react';

export function AdaptiveCardPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <AdaptiveCard density="compact">
        <span className="text-sm text-foreground">density="compact"</span>
      </AdaptiveCard>
      <AdaptiveCard>
        <span className="text-sm text-foreground">density="normal" (por defecto)</span>
      </AdaptiveCard>
      <AdaptiveCard density="comfortable">
        <span className="text-sm text-foreground">density="comfortable"</span>
      </AdaptiveCard>
      <AdaptiveCard bodyOnly>
        <span className="text-sm text-muted-foreground">
          bodyOnly: sin borde, fondo ni padding.
        </span>
      </AdaptiveCard>
    </div>
  );
}
