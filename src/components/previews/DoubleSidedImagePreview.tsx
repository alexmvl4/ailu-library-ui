import { DoubleSidedImage } from '@ailu-ui/react';

// SVGs en data URI para no depender de archivos externos en el preview.
const claro =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="120"><rect width="220" height="120" rx="12" fill="%23f1f2f4"/><text x="110" y="66" font-family="sans-serif" font-size="16" fill="%23111827" text-anchor="middle">Versión clara</text></svg>',
  );
const oscuro =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="120"><rect width="220" height="120" rx="12" fill="%23232326"/><text x="110" y="66" font-family="sans-serif" font-size="16" fill="%23ededf0" text-anchor="middle">Versión oscura</text></svg>',
  );

export function DoubleSidedImagePreview() {
  return (
    <div className="flex flex-col items-center gap-3">
      <DoubleSidedImage src={claro} darkSrc={oscuro} alt="Ilustración de ejemplo" />
      <span className="text-sm text-muted-foreground">
        Cambia con el tema del showcase.
      </span>
    </div>
  );
}
