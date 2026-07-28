import { Card, Masonry } from '@ailu-ui/react';

const ALTURAS = [80, 140, 60, 110, 90, 160, 70, 120];

export function MasonryPreview() {
  return (
    <Masonry columns={3} className="w-full">
      {ALTURAS.map((h, i) => (
        <Card key={i} className="justify-end" style={{ height: h }}>
          <span className="text-sm text-muted-foreground">Elemento {i + 1}</span>
        </Card>
      ))}
    </Masonry>
  );
}
