import { Spinner } from '@ailu-ui/react';

export function SpinnerPreview() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end gap-6">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Spinner size={size} label={`Cargando (${size})`} />
            <span className="text-xs text-muted-foreground">{size}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-6">
        {(['accent', 'success', 'warning', 'danger'] as const).map((color) => (
          <div key={color} className="flex flex-col items-center gap-2">
            <Spinner color={color} />
            <span className="text-xs text-muted-foreground">{color}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
