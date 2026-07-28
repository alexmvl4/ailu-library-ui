import * as React from 'react';
import { IconButton, type IconButtonProps } from './icon-button';
import { usePlatformShell } from './platform-shell-context';
import { cn } from './cn';

export interface NavToggleProps extends Omit<IconButtonProps, 'aria-label' | 'children'> {
  /** Estado controlado. Si se omite, se toma del PlatformShellProvider. */
  isOpen?: boolean;
  onToggle?: () => void;
  /** Anima entre hamburguesa y aspa. */
  animated?: boolean;
  'aria-label'?: string;
  /** Id del elemento que controla, para `aria-controls`. */
  controls?: string;
}

/**
 * Botón de apertura de la navegación lateral.
 *
 * Sin props toma el estado del shell, así que la misma instancia sirve en el
 * encabezado y dentro del panel sin cablear nada.
 */
export const NavToggle = React.forwardRef<HTMLButtonElement, NavToggleProps>(
  ({ className, isOpen, onToggle, animated = true, controls, ...props }, ref) => {
    const shell = usePlatformShell();
    const open = isOpen ?? shell.isSidebarOpen;
    const toggle = onToggle ?? shell.toggleSidebar;

    const barBase =
      'absolute left-0 h-0.5 w-full rounded-full bg-current [transition:transform_200ms_ease,opacity_150ms_ease] motion-reduce:transition-none';

    return (
      <IconButton
        ref={ref}
        aria-label={props['aria-label'] ?? (open ? 'Ocultar navegación' : 'Mostrar navegación')}
        aria-expanded={open}
        aria-controls={controls}
        onPress={toggle}
        className={cn('nav-toggle', className)}
        {...props}
      >
        <span aria-hidden="true" className="relative block h-4 w-4">
          <span
            className={cn(
              barBase,
              'top-0.5',
              animated && open && 'translate-y-[6px] rotate-45',
            )}
          />
          <span
            className={cn(barBase, 'top-[7px]', animated && open && 'opacity-0')}
          />
          <span
            className={cn(
              barBase,
              'top-[13px]',
              animated && open && '-translate-y-[6px] -rotate-45',
            )}
          />
        </span>
      </IconButton>
    );
  },
);
NavToggle.displayName = 'NavToggle';
