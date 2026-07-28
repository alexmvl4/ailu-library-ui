import { Button, PlatformShellProvider, usePlatformShell } from '@ailu-ui/react';

function Estado() {
  const { isSidebarOpen, toggleSidebar, isSidebarCollapsed, setSidebarCollapsed, isMobile, user, activeViewId, setActiveView, views } =
    usePlatformShell();

  return (
    <div className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Barra abierta</dt>
        <dd className="text-foreground">{String(isSidebarOpen)}</dd>
        <dt className="text-muted-foreground">Colapsada</dt>
        <dd className="text-foreground">{String(isSidebarCollapsed)}</dd>
        <dt className="text-muted-foreground">Móvil</dt>
        <dd className="text-foreground">{String(isMobile)}</dd>
        <dt className="text-muted-foreground">Usuario</dt>
        <dd className="truncate text-foreground">{user?.name ?? '—'}</dd>
        <dt className="text-muted-foreground">Vista activa</dt>
        <dd className="text-foreground">{activeViewId ?? '—'}</dd>
      </dl>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onPress={toggleSidebar}>Alternar barra</Button>
        <Button size="sm" variant="outline" onPress={() => setSidebarCollapsed(!isSidebarCollapsed)}>
          Colapsar
        </Button>
        {views.map((v) => (
          <Button
            key={v.id}
            size="sm"
            variant={v.id === activeViewId ? 'primary' : 'outline'}
            onPress={() => setActiveView(v.id)}
          >
            {v.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function PlatformShellContextPreview() {
  return (
    <PlatformShellProvider
      user={{ id: '1', name: 'Ana Ruiz', role: 'Administradora' }}
      views={[{ id: 'socios', label: 'Socios' }, { id: 'clases', label: 'Clases' }]}
      defaultActiveViewId="socios"
    >
      <Estado />
    </PlatformShellProvider>
  );
}
