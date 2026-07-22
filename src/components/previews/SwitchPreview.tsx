import { useState } from 'react';
import { Switch } from '@/components/ui/switch';

export function SwitchPreview() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3 text-sm text-foreground">
        <Switch checked={on} onCheckedChange={setOn} aria-label="Notificaciones push" />
        Notificaciones push {on ? 'activadas' : 'desactivadas'}
      </label>
      <label className="flex items-center gap-3 text-sm text-muted-foreground">
        <Switch disabled aria-label="Opción deshabilitada" />
        Opción deshabilitada
      </label>
    </div>
  );
}
