import * as React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { IconButton } from './icon-button';
import { cn } from './cn';

export interface RowAction {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  onSelect?: () => void;
  /** Pinta la acción en rojo y la agrupa al final del menú. */
  destructive?: boolean;
  isDisabled?: boolean;
  /** Abre un separador antes de esta acción. */
  separatorBefore?: boolean;
}

export interface RowActionsMenuProps {
  actions: readonly RowAction[];
  /** Título del menú, útil para identificar la fila. */
  label?: React.ReactNode;
  /** Nombre accesible del disparador. */
  triggerLabel?: string;
  align?: 'start' | 'end';
  isDisabled?: boolean;
  className?: string;
}

const EllipsisIcon = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <circle cx="12" cy="5" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="12" cy="19" r="1.6" />
  </svg>
);

/**
 * Menú de acciones de una fila de tabla.
 *
 * Las acciones destructivas se reordenan al final y se separan del resto: en un
 * menú compacto, tener "Eliminar" pegado a "Editar" invita al clic equivocado.
 */
export function RowActionsMenu({
  actions,
  label,
  triggerLabel = 'Acciones de la fila',
  align = 'end',
  isDisabled = false,
  className,
}: RowActionsMenuProps) {
  const safe = actions.filter((a) => !a.destructive);
  const destructive = actions.filter((a) => a.destructive);
  const ordered = [...safe, ...destructive];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton
          size="sm"
          variant="ghost"
          aria-label={triggerLabel}
          isDisabled={isDisabled}
          className={className}
        >
          {EllipsisIcon}
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="row-actions-menu">
        {label ? <DropdownMenuLabel>{label}</DropdownMenuLabel> : null}
        {ordered.map((action, i) => {
          const startsDestructiveGroup =
            action.destructive && i > 0 && !ordered[i - 1]?.destructive;
          return (
            <React.Fragment key={action.id}>
              {action.separatorBefore || startsDestructiveGroup ? (
                <DropdownMenuSeparator />
              ) : null}
              <DropdownMenuItem
                destructive={action.destructive}
                disabled={action.isDisabled}
                onClick={action.onSelect}
                className={cn('flex items-center gap-2')}
              >
                {action.icon ? (
                  <span aria-hidden="true" className="flex shrink-0 items-center">
                    {action.icon}
                  </span>
                ) : null}
                {action.label}
              </DropdownMenuItem>
            </React.Fragment>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
