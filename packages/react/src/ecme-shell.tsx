import * as React from 'react';
import {
  PlatformShellProvider,
  usePlatformShell,
  type PlatformShellProviderProps,
} from './platform-shell-context';
import { IconButton } from './icon-button';
import { cn } from './cn';

const MenuIcon = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export interface EcmeShellProps
  extends Omit<PlatformShellProviderProps, 'children'> {
  /** Marca o logo, arriba de la barra lateral. */
  brand?: React.ReactNode;
  /** Navegación principal. */
  sidebar?: React.ReactNode;
  /** Pie de la barra lateral, normalmente `SideNavUserFooter`. */
  sidebarFooter?: React.ReactNode;
  /** Zona izquierda del encabezado (título, migas). */
  header?: React.ReactNode;
  /** Zona derecha del encabezado, normalmente `AdminShellHeaderExtras`. */
  headerExtras?: React.ReactNode;
  /** Banda a todo el ancho bajo el encabezado (avisos globales). */
  banner?: React.ReactNode;
  sidebarWidth?: number;
  collapsedWidth?: number;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Props de layout. Se declaran aparte en vez de con `Omit<…, keyof
 * PlatformShellProviderProps>`: ese Omit también quitaría `children`, que
 * ambos tipos declaran.
 */
type ShellLayoutProps = Pick<
  EcmeShellProps,
  | 'brand'
  | 'sidebar'
  | 'sidebarFooter'
  | 'header'
  | 'headerExtras'
  | 'banner'
  | 'sidebarWidth'
  | 'collapsedWidth'
  | 'className'
  | 'children'
>;

/** Layout interno: necesita estar dentro del provider para leer el contexto. */
function ShellLayout({
  brand,
  sidebar,
  sidebarFooter,
  header,
  headerExtras,
  banner,
  sidebarWidth = 272,
  collapsedWidth = 72,
  className,
  children,
}: ShellLayoutProps) {
  const { isSidebarOpen, setSidebarOpen, toggleSidebar, isSidebarCollapsed, isMobile } =
    usePlatformShell();

  const width = isSidebarCollapsed && !isMobile ? collapsedWidth : sidebarWidth;

  return (
    <div className={cn('ecme-shell flex min-h-screen bg-background', className)}>
      {/* En móvil la barra flota sobre el contenido con velo; en escritorio
          empuja el layout. Un solo nodo evita duplicar la navegación. */}
      {isMobile && isSidebarOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm"
        />
      ) : null}

      <aside
        data-collapsed={isSidebarCollapsed || undefined}
        data-open={isSidebarOpen || undefined}
        className={cn(
          'ecme-shell__sidebar z-50 flex shrink-0 flex-col border-r border-border bg-card',
          '[transition:width_200ms_ease,transform_200ms_ease] motion-reduce:transition-none',
          isMobile
            ? 'fixed inset-y-0 left-0'
            : 'sticky top-0 h-screen',
          isMobile && !isSidebarOpen && '-translate-x-full',
          !isMobile && !isSidebarOpen && 'w-0 overflow-hidden border-r-0',
        )}
        style={{ width: isMobile || isSidebarOpen ? width : 0 }}
      >
        {brand ? (
          <div className="ecme-shell__brand flex h-14 shrink-0 items-center gap-2 border-b border-border px-4">
            {brand}
          </div>
        ) : null}
        <nav className="ecme-shell__nav flex-1 overflow-y-auto p-2">{sidebar}</nav>
        {sidebarFooter}
      </aside>

      <div className="ecme-shell__main flex min-w-0 flex-1 flex-col">
        <header className="ecme-shell__header sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4">
          <IconButton
            size="sm"
            variant="ghost"
            aria-label={isSidebarOpen ? 'Ocultar navegación' : 'Mostrar navegación'}
            aria-expanded={isSidebarOpen}
            onPress={toggleSidebar}
          >
            {MenuIcon}
          </IconButton>
          <div className="flex min-w-0 flex-1 items-center gap-3">{header}</div>
          {headerExtras}
        </header>

        {banner ? <div className="ecme-shell__banner px-4 pt-4">{banner}</div> : null}

        <main className="ecme-shell__content min-w-0 flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}

/**
 * Shell de la plataforma: barra lateral, encabezado y área de contenido.
 *
 * Monta el `PlatformShellProvider` por dentro, así que basta con renderizarlo
 * una vez en la raíz; los componentes del shell leen el contexto sin cableado
 * extra.
 */
export function EcmeShell({
  user,
  tenant,
  views,
  activeViewId,
  defaultActiveViewId,
  onViewChange,
  defaultSidebarOpen,
  defaultSidebarCollapsed,
  mobileBreakpoint,
  ...layout
}: EcmeShellProps) {
  return (
    <PlatformShellProvider
      user={user}
      tenant={tenant}
      views={views}
      activeViewId={activeViewId}
      defaultActiveViewId={defaultActiveViewId}
      onViewChange={onViewChange}
      defaultSidebarOpen={defaultSidebarOpen}
      defaultSidebarCollapsed={defaultSidebarCollapsed}
      mobileBreakpoint={mobileBreakpoint}
    >
      <ShellLayout {...layout} />
    </PlatformShellProvider>
  );
}
