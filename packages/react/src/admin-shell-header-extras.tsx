import * as React from 'react';
import { IconButton } from './icon-button';
import { Badge } from './badge';
import { cn } from './cn';

export interface HeaderExtraAction {
  id: string;
  icon: React.ReactNode;
  /** Nombre accesible: estos botones nunca llevan texto visible. */
  label: string;
  onSelect?: () => void;
  /** Contador mostrado sobre el icono. `0` no pinta nada. */
  count?: number;
  isDisabled?: boolean;
}

export interface AdminShellHeaderExtrasProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Acciones rápidas del encabezado (notificaciones, ayuda, buscar…). */
  actions?: readonly HeaderExtraAction[];
  /** Contenido libre antes de las acciones (selector de sucursal, buscador…). */
  children?: React.ReactNode;
  /** Bloque final, normalmente el menú de usuario. */
  trailing?: React.ReactNode;
  /** Tope del contador antes de mostrar "+". */
  maxCount?: number;
}

/**
 * Zona derecha del encabezado del shell: acciones rápidas y menú de usuario.
 *
 * Se separa de `EcmeShell` para que las pantallas puedan variar sus acciones
 * sin tocar el layout, que es lo único que el shell necesita conocer.
 */
export const AdminShellHeaderExtras = React.forwardRef<
  HTMLDivElement,
  AdminShellHeaderExtrasProps
>(({ className, actions = [], children, trailing, maxCount = 99, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'admin-shell-header-extras flex items-center gap-1',
      className,
    )}
    {...props}
  >
    {children}

    {actions.map((action) => {
      const button = (
        <IconButton
          size="sm"
          variant="ghost"
          aria-label={
            // El contador entra en el nombre accesible: un lector de pantalla
            // no ve el badge y "Notificaciones" a secas perdería el dato.
            action.count
              ? `${action.label} (${action.count})`
              : action.label
          }
          isDisabled={action.isDisabled}
          onPress={action.onSelect}
        >
          {action.icon}
        </IconButton>
      );

      return action.count ? (
        <Badge.Anchor key={action.id}>
          {button}
          <Badge color="danger" size="sm" placement="top-right">
            {action.count > maxCount ? `${maxCount}+` : action.count}
          </Badge>
        </Badge.Anchor>
      ) : (
        <React.Fragment key={action.id}>{button}</React.Fragment>
      );
    })}

    {trailing ? (
      <div className="ml-1 flex items-center">{trailing}</div>
    ) : null}
  </div>
));
AdminShellHeaderExtras.displayName = 'AdminShellHeaderExtras';
