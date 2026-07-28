import {
  AdminShellHeaderExtras,
  AdminViewSwitcher,
  Avatar,
  CardShell,
  EcmeShell,
  SideNavUserFooter,
} from '@ailu-ui/react';
import { Bell, CalendarDays, LayoutDashboard, LogOut, Users } from 'lucide-react';

const VIEWS = [
  { id: 'resumen', label: 'Resumen', icon: <LayoutDashboard size={14} /> },
  { id: 'socios', label: 'Socios', icon: <Users size={14} /> },
  { id: 'clases', label: 'Clases', icon: <CalendarDays size={14} /> },
];

export function EcmeShellPreview() {
  return (
    // El shell ocupa la pantalla completa (`min-h-screen`); aquí se acota al
    // marco del preview para que el pie de la barra lateral quede a la vista.
    <div className="h-[420px] w-full overflow-hidden rounded-2xl border border-border">
      <div className="h-full overflow-auto">
        <EcmeShell
          // El aside usa `h-screen` porque el shell está pensado para ocupar la
          // ventana; dentro del marco del preview hay que acotarlo también.
          className="h-full [min-height:0]! [&_aside]:h-full!"
          views={VIEWS}
          defaultActiveViewId="socios"
          user={{ id: '1', name: 'Ana Ruiz', email: 'ana@gimnasio.mx', role: 'Administradora' }}
          brand={<span className="font-semibold text-foreground">Ailu Gym</span>}
          sidebar={
            <ul className="flex flex-col gap-1">
              {VIEWS.map((v) => (
                <li key={v.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {v.icon}
                    {v.label}
                  </button>
                </li>
              ))}
            </ul>
          }
          sidebarFooter={
            <SideNavUserFooter
              actions={[{ id: 'logout', label: 'Cerrar sesión', icon: <LogOut size={14} />, destructive: true }]}
            />
          }
          header={<AdminViewSwitcher />}
          headerExtras={
            <AdminShellHeaderExtras
              actions={[{ id: 'notif', icon: <Bell size={16} />, label: 'Notificaciones', count: 3 }]}
              trailing={<Avatar size="sm" fallback="AR" />}
            />
          }
        >
          <CardShell title="Socios activos" description="Julio 2026">
            <p className="text-sm text-muted-foreground">248 socios con membresía vigente.</p>
          </CardShell>
        </EcmeShell>
      </div>
    </div>
  );
}
