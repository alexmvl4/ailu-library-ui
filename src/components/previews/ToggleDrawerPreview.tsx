import { Button, ToggleDrawer } from '@ailu-ui/react';

export function ToggleDrawerPreview() {
  return (
    <ToggleDrawer
      trigger={<Button>Ver filtros</Button>}
      title="Filtros"
      description="Acota el listado de socios."
      footer={<Button size="sm">Aplicar</Button>}
    >
      <p className="text-sm text-muted-foreground">
        Estado, plan, sucursal y rango de alta.
      </p>
    </ToggleDrawer>
  );
}
