import { Button, Card, Loading } from '@ailu-ui/react';
import { useState } from 'react';

export function LoadingPreview() {
  const [cargando, setCargando] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Button size="sm" className="self-start" onPress={() => setCargando((c) => !c)}>
        {cargando ? 'Terminar carga' : 'Volver a cargar'}
      </Button>

      <Loading loading={cargando} type="cover">
        <Card>
          <Card.Header>
            <Card.Title>Socios activos</Card.Title>
          </Card.Header>
          <Card.Content>248 con membresía vigente.</Card.Content>
        </Card>
      </Loading>

      <div className="rounded-2xl border border-border">
        <Loading loading={cargando} message="Cargando reportes…">
          <p className="p-4 text-sm text-foreground">Contenido ya cargado.</p>
        </Loading>
      </div>
    </div>
  );
}
