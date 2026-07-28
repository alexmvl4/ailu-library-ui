import * as React from 'react';
import { Avatar } from './avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { usePlatformShell, type ShellUser } from './platform-shell-context';
import { cn } from './cn';

export interface UserMenuAction {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  onSelect?: () => void;
  destructive?: boolean;
  separatorBefore?: boolean;
}

export interface SideNavUserFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Usuario mostrado. Si se omite, se toma del PlatformShellProvider. */
  user?: ShellUser;
  actions?: readonly UserMenuAction[];
  /** Fuerza el modo colapsado. Si se omite, se toma del shell. */
  isCollapsed?: boolean;
}

const iniciales = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

/**
 * Bloque de usuario al pie de la barra lateral, con su menú de cuenta.
 *
 * Colapsado deja solo el avatar, pero conserva el menú completo: perder el
 * acceso a "Cerrar sesión" al plegar la barra sería una regresión funcional.
 */
export const SideNavUserFooter = React.forwardRef<
  HTMLDivElement,
  SideNavUserFooterProps
>(({ className, user, actions = [], isCollapsed, ...props }, ref) => {
  const shell = usePlatformShell();
  const resolved = user ?? shell.user;
  const collapsed = isCollapsed ?? shell.isSidebarCollapsed;

  if (!resolved) return null;

  const avatar = (
    <Avatar
      src={resolved.avatarUrl}
      alt={resolved.name}
      fallback={iniciales(resolved.name)}
      size="sm"
    />
  );

  return (
    <div
      ref={ref}
      className={cn(
        'side-nav-user-footer border-t border-border p-2',
        className,
      )}
      {...props}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label={`Cuenta de ${resolved.name}`}
            className={cn(
              'flex w-full items-center gap-2 rounded-xl p-2 text-left transition-colors hover:bg-muted',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              collapsed && 'justify-center',
            )}
          >
            {avatar}
            {collapsed ? null : (
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium text-foreground">
                  {resolved.name}
                </span>
                {resolved.role || resolved.email ? (
                  <span className="truncate text-xs text-muted-foreground">
                    {resolved.role ?? resolved.email}
                  </span>
                ) : null}
              </span>
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="min-w-56">
          <DropdownMenuLabel>
            <span className="flex flex-col">
              <span className="text-foreground">{resolved.name}</span>
              {resolved.email ? (
                <span className="font-normal text-muted-foreground">
                  {resolved.email}
                </span>
              ) : null}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {actions.map((action) => (
            <React.Fragment key={action.id}>
              {action.separatorBefore ? <DropdownMenuSeparator /> : null}
              <DropdownMenuItem
                destructive={action.destructive}
                onClick={action.onSelect}
                className="flex items-center gap-2"
              >
                {action.icon ? (
                  <span aria-hidden="true" className="flex shrink-0 items-center">
                    {action.icon}
                  </span>
                ) : null}
                {action.label}
              </DropdownMenuItem>
            </React.Fragment>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
});
SideNavUserFooter.displayName = 'SideNavUserFooter';
