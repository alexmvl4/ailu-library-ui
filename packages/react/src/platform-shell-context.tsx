import * as React from 'react';

export interface ShellUser {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  /** Rol mostrado bajo el nombre. */
  role?: string;
}

export interface ShellTenant {
  id: string;
  name: string;
  /** Sucursal o marca activa, si la plataforma es multi-sede. */
  logoUrl?: string;
}

export interface ShellView {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Ruta asociada, si la navegación es por URL. */
  href?: string;
}

export interface PlatformShellContextValue {
  /** Barra lateral desplegada. En móvil se comporta como overlay. */
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  /** Barra lateral colapsada a solo iconos. */
  isSidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  /** Viewport estrecho: la barra lateral pasa a overlay. */
  isMobile: boolean;
  user?: ShellUser;
  tenant?: ShellTenant;
  views: readonly ShellView[];
  activeViewId?: string;
  setActiveView: (id: string) => void;
}

const noop = () => {};

const defaults: PlatformShellContextValue = {
  isSidebarOpen: true,
  setSidebarOpen: noop,
  toggleSidebar: noop,
  isSidebarCollapsed: false,
  setSidebarCollapsed: noop,
  isMobile: false,
  views: [],
  setActiveView: noop,
};

const PlatformShellContext =
  React.createContext<PlatformShellContextValue>(defaults);

/**
 * Estado compartido del shell: barra lateral, usuario, tenant y vista activa.
 *
 * Devuelve valores por defecto sin provider, para que un componente del shell
 * pueda renderizarse aislado (en un test o un preview) sin reventar.
 */
export function usePlatformShell(): PlatformShellContextValue {
  return React.useContext(PlatformShellContext);
}

export interface PlatformShellProviderProps {
  children: React.ReactNode;
  user?: ShellUser;
  tenant?: ShellTenant;
  views?: readonly ShellView[];
  activeViewId?: string;
  defaultActiveViewId?: string;
  onViewChange?: (id: string) => void;
  defaultSidebarOpen?: boolean;
  defaultSidebarCollapsed?: boolean;
  /** Ancho en píxeles por debajo del cual se considera móvil. */
  mobileBreakpoint?: number;
}

export function PlatformShellProvider({
  children,
  user,
  tenant,
  views = [],
  activeViewId,
  defaultActiveViewId,
  onViewChange,
  defaultSidebarOpen = true,
  defaultSidebarCollapsed = false,
  mobileBreakpoint = 768,
}: PlatformShellProviderProps) {
  const [isSidebarOpen, setSidebarOpen] = React.useState(defaultSidebarOpen);
  const [isSidebarCollapsed, setSidebarCollapsed] = React.useState(
    defaultSidebarCollapsed,
  );
  const [isMobile, setMobile] = React.useState(false);

  const isViewControlled = activeViewId !== undefined;
  const [internalView, setInternalView] = React.useState(
    defaultActiveViewId ?? views[0]?.id,
  );
  const activeId = isViewControlled ? activeViewId : internalView;

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const query = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`);
    const sync = () => {
      setMobile(query.matches);
      // Al entrar en móvil la barra se cierra: como overlay, dejarla abierta
      // taparía el contenido nada más cargar.
      if (query.matches) setSidebarOpen(false);
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [mobileBreakpoint]);

  const setActiveView = React.useCallback(
    (id: string) => {
      if (!isViewControlled) setInternalView(id);
      onViewChange?.(id);
    },
    [isViewControlled, onViewChange],
  );

  const value = React.useMemo<PlatformShellContextValue>(
    () => ({
      isSidebarOpen,
      setSidebarOpen,
      toggleSidebar: () => setSidebarOpen((o) => !o),
      isSidebarCollapsed,
      setSidebarCollapsed,
      isMobile,
      user,
      tenant,
      views,
      activeViewId: activeId,
      setActiveView,
    }),
    [
      isSidebarOpen,
      isSidebarCollapsed,
      isMobile,
      user,
      tenant,
      views,
      activeId,
      setActiveView,
    ],
  );

  return (
    <PlatformShellContext.Provider value={value}>
      {children}
    </PlatformShellContext.Provider>
  );
}
