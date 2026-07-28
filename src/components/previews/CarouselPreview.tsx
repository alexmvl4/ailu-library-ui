import { Carousel } from '@ailu-ui/react';

const CLASES = [
  { titulo: 'Boxeo', hora: 'Lun y Mié · 07:00' },
  { titulo: 'MMA', hora: 'Mar y Jue · 19:00' },
  { titulo: 'BJJ', hora: 'Mié y Vie · 10:00' },
  { titulo: 'CrossFit', hora: 'Diario · 12:00' },
  { titulo: 'Yoga', hora: 'Sáb · 09:00' },
];

export function CarouselPreview() {
  return (
    <Carousel className="w-full max-w-md px-4" slidesPerView={2} loop aria-label="Clases">
      <Carousel.Content>
        {CLASES.map((c) => (
          <div
            key={c.titulo}
            className="flex h-28 flex-col justify-end rounded-2xl border border-border bg-card p-4"
          >
            <span className="text-sm font-medium text-foreground">{c.titulo}</span>
            <span className="text-xs text-muted-foreground">{c.hora}</span>
          </div>
        ))}
      </Carousel.Content>
      <Carousel.Previous />
      <Carousel.Next />
      <Carousel.Dots />
    </Carousel>
  );
}
