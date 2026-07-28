import { SideNavUserFooter } from '@ailu-ui/react';
import { LogOut, Settings, UserRound } from 'lucide-react';

export function SideNavUserFooterPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="rounded-2xl border border-border bg-card">
        <SideNavUserFooter
          user={{ id: '1', name: 'Ana Ruiz', email: 'ana@gimnasio.mx', role: 'Administradora' }}
          actions={[
            { id: 'profile', label: 'Mi perfil', icon: <UserRound size={14} /> },
            { id: 'settings', label: 'Ajustes', icon: <Settings size={14} /> },
            { id: 'logout', label: 'Cerrar sesión', icon: <LogOut size={14} />, destructive: true, separatorBefore: true },
          ]}
        />
      </div>

      <div className="w-20 rounded-2xl border border-border bg-card">
        <SideNavUserFooter
          isCollapsed
          user={{ id: '1', name: 'Ana Ruiz', email: 'ana@gimnasio.mx' }}
          actions={[{ id: 'logout', label: 'Cerrar sesión', destructive: true }]}
        />
      </div>
    </div>
  );
}
