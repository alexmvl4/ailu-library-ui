import { BarLoader, CardSkeleton, DotsLoader, TableSkeleton } from '@ailu-ui/react';

export function LoadersPreview() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex items-center gap-6">
        <span className="w-24 text-xs text-muted-foreground">DotsLoader</span>
        <span className="text-primary"><DotsLoader label="Cargando" /></span>
        <span className="text-muted-foreground"><DotsLoader size="lg" /></span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">BarLoader (indeterminada y al 65%)</span>
        <BarLoader />
        <BarLoader value={65} />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">TableSkeleton</span>
        <TableSkeleton rows={3} columns={4} />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">CardSkeleton</span>
        <CardSkeleton withMedia />
      </div>
    </div>
  );
}
