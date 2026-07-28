import { EllipsisButton } from '@ailu-ui/react';

export function EllipsisButtonPreview() {
  return (
    <div className="flex items-center gap-4">
      <EllipsisButton />
      <EllipsisButton orientation="vertical" />
      <EllipsisButton variant="outline" />
      <EllipsisButton size="sm" variant="secondary" />
      <EllipsisButton isDisabled />
    </div>
  );
}
