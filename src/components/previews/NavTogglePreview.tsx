import { NavToggle } from '@ailu-ui/react';
import { useState } from 'react';

export function NavTogglePreview() {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <NavToggle
        isOpen={abierto}
        onToggle={() => setAbierto((a) => !a)}
        variant="outline"
      />
      <span className="text-sm text-muted-foreground">
        {abierto ? 'Navegación abierta' : 'Navegación cerrada'}
      </span>
    </div>
  );
}
