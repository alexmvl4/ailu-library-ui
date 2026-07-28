import { AdminViewSwitcher } from '@ailu-ui/react';
import { CalendarDays, LayoutDashboard, Users } from 'lucide-react';
import { useState } from 'react';

const POCAS = [
  { id: 'resumen', label: 'Resumen', icon: <LayoutDashboard size={14} /> },
  { id: 'socios', label: 'Socios', icon: <Users size={14} /> },
  { id: 'clases', label: 'Clases', icon: <CalendarDays size={14} /> },
];

const MUCHAS = [
  ...POCAS,
  { id: 'pagos', label: 'Pagos' },
  { id: 'reportes', label: 'Reportes' },
  { id: 'ajustes', label: 'Ajustes' },
];

export function AdminViewSwitcherPreview() {
  const [a, setA] = useState('socios');
  const [b, setB] = useState('pagos');

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <AdminViewSwitcher views={POCAS} value={a} onValueChange={setA} />
        <span className="text-xs text-muted-foreground">3 vistas → segmentado</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AdminViewSwitcher views={MUCHAS} value={b} onValueChange={setB} />
        <span className="text-xs text-muted-foreground">6 vistas → menú automático</span>
      </div>
    </div>
  );
}
