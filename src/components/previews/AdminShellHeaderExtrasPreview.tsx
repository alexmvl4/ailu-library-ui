import { AdminShellHeaderExtras, Avatar, StatusTag } from '@ailu-ui/react';
import { Bell, CircleHelp, Search } from 'lucide-react';

export function AdminShellHeaderExtrasPreview() {
  return (
    <div className="flex w-full max-w-lg items-center justify-end rounded-2xl border border-border bg-card px-3 py-2">
      <AdminShellHeaderExtras
        actions={[
          { id: 'search', icon: <Search size={16} />, label: 'Buscar' },
          { id: 'notif', icon: <Bell size={16} />, label: 'Notificaciones', count: 12 },
          { id: 'help', icon: <CircleHelp size={16} />, label: 'Ayuda' },
        ]}
        trailing={<Avatar size="sm" fallback="AR" />}
      >
        <StatusTag status="active" label="Sucursal Centro" />
      </AdminShellHeaderExtras>
    </div>
  );
}
