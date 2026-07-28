import { GymGraceBanner } from '@ailu-ui/react';

export function GymGraceBannerPreview() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <GymGraceBanner
        daysRemaining={7}
        planName="Premium"
        endsOn="2026-08-04"
        onAction={() => {}}
        onDismiss={() => {}}
      />
      <GymGraceBanner daysRemaining={2} planName="Básico" endsOn="2026-07-30" onAction={() => {}} />
      <GymGraceBanner daysRemaining={0} planName="Premium" onAction={() => {}} onDismiss={() => {}} />
    </div>
  );
}
