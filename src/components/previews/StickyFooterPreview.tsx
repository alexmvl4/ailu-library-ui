import { Button, StickyFooter } from '@ailu-ui/react';

export function StickyFooterPreview() {
  return (
    <div className="h-64 w-full max-w-md overflow-y-auto rounded-2xl border border-border">
      <div className="p-4">
        <p className="mb-3 text-sm text-muted-foreground">
          Desplaza para ver cómo el pie se mantiene abajo.
        </p>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} className="py-2 text-sm text-foreground">
            Campo del formulario {i + 1}
          </p>
        ))}
      </div>
      <StickyFooter spread>
        <span className="text-xs text-muted-foreground">Cambios sin guardar</span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">Descartar</Button>
          <Button size="sm">Guardar</Button>
        </div>
      </StickyFooter>
    </div>
  );
}
