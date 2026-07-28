import { CloseButton } from '@ailu-ui/react';
import { useState } from 'react';

export function CloseButtonPreview() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <CloseButton onPress={() => setCount((c) => c + 1)} />
          <span className="text-xs text-muted-foreground">Por defecto</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CloseButton isDisabled />
          <span className="text-xs text-muted-foreground">Deshabilitado</span>
        </div>
      </div>
      <span className="text-sm text-muted-foreground">Pulsado {count} veces</span>
    </div>
  );
}
