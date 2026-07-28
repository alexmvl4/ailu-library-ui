import { Button, CardDouble } from '@ailu-ui/react';

export function CardDoublePreview() {
  return (
    <CardDouble className="w-full max-w-sm">
      <CardDouble.Header>
        <CardDouble.Title>Plan Premium</CardDouble.Title>
        <CardDouble.Description>
          Acceso ilimitado a todas las clases.
        </CardDouble.Description>
      </CardDouble.Header>

      <CardDouble.Body>
        <CardDouble.Title>Incluye</CardDouble.Title>
        <CardDouble.Description>
          Boxeo, MMA, CrossFit y yoga, sin límite de reservas.
        </CardDouble.Description>
      </CardDouble.Body>

      <CardDouble.Footer className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Detalles
        </Button>
        <Button size="sm">Contratar</Button>
      </CardDouble.Footer>
    </CardDouble>
  );
}
