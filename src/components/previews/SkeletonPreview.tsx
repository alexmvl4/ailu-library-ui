import { Skeleton } from '@ailu-ui/react';

export function SkeletonPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">animationType="pulse"</span>
        <Skeleton animationType="pulse" className="h-16 w-full rounded-xl" />
      </div>
    </div>
  );
}
