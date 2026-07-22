import { Tooltip } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

export function TooltipPreview() {
  return (
    <div className="flex items-center gap-6 py-6">
      <Tooltip content="Próxima clase: 18:00" side="top">
        <Button variant="outline">Arriba</Button>
      </Tooltip>
      <Tooltip content="12 asistencias este mes" side="bottom">
        <Button variant="outline">Abajo</Button>
      </Tooltip>
      <Tooltip content="Renueva antes del día 15" side="right">
        <Button variant="outline">Derecha</Button>
      </Tooltip>
    </div>
  );
}
