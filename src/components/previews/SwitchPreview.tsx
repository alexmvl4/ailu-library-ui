import { useState } from 'react';
import { Switch } from '@ailu-ui/react';

export function SwitchPreview() {
  const [on, setOn] = useState(true);
  return (
    <div className="grid grid-cols-[auto_16rem] items-center gap-x-3 gap-y-4">
      <Switch checked={on} onCheckedChange={setOn} aria-label="Notificaciones push" />
      <span className="text-sm text-foreground">
        Notificaciones push {on ? 'activadas' : 'desactivadas'}
      </span>
      <Switch disabled aria-label="Opción deshabilitada" />
      <span className="text-sm text-muted-foreground">Opción deshabilitada</span>
    </div>
  );
}
