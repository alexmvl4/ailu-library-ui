import * as React from 'react';
import { Segment } from './segment';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { Button } from './button';
import { usePlatformShell, type ShellView } from './platform-shell-context';
import { cn } from './cn';

export interface AdminViewSwitcherProps {
  /** Vistas disponibles. Si se omite, se toman del PlatformShellProvider. */
  views?: readonly ShellView[];
  value?: string;
  onValueChange?: (id: string) => void;
  /** `auto` usa el control segmentado y cae a menú cuando hay muchas vistas. */
  variant?: 'auto' | 'segmented' | 'menu';
  /** Vistas a partir de las cuales `auto` cambia a menú. */
  menuThreshold?: number;
  size?: 'sm' | 'md';
  className?: string;
  'aria-label'?: string;
}

const ChevronDown = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/**
 * Selector de la vista activa del panel (Resumen, Socios, Clases…).
 *
 * Cambia de control segmentado a menú desplegable según cuántas vistas haya:
 * un segmentado con ocho opciones no cabe en el encabezado y se parte en dos
 * líneas.
 */
export function AdminViewSwitcher({
  views,
  value,
  onValueChange,
  variant = 'auto',
  menuThreshold = 4,
  size = 'sm',
  className,
  ...props
}: AdminViewSwitcherProps) {
  const shell = usePlatformShell();
  const items = views ?? shell.views;
  const active = value ?? shell.activeViewId;
  const change = onValueChange ?? shell.setActiveView;

  const resolved =
    variant === 'auto'
      ? items.length > menuThreshold
        ? 'menu'
        : 'segmented'
      : variant;

  const current = items.find((v) => v.id === active);

  if (items.length === 0) return null;

  if (resolved === 'menu') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size={size}
            className={cn('admin-view-switcher gap-2', className)}
            aria-label={props['aria-label'] ?? 'Cambiar de vista'}
          >
            {current?.icon}
            {current?.label ?? 'Vista'}
            {ChevronDown}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {items.map((view) => (
            <DropdownMenuItem
              key={view.id}
              onClick={() => change(view.id)}
              className="flex items-center gap-2"
            >
              {view.icon ? (
                <span aria-hidden="true" className="flex shrink-0 items-center">
                  {view.icon}
                </span>
              ) : null}
              {view.label}
              {view.id === active ? (
                <span aria-hidden="true" className="ml-auto text-primary">
                  ✓
                </span>
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Segment
      size={size}
      selectedKeys={active ? [active] : []}
      onSelectionChange={(keys) => {
        const next = [...keys][0];
        if (next) change(next);
      }}
      disallowEmptySelection
      aria-label={props['aria-label'] ?? 'Cambiar de vista'}
      className={cn('admin-view-switcher', className)}
    >
      {items.map((view) => (
        <Segment.Item key={view.id} id={view.id}>
          {view.icon}
          {view.label}
        </Segment.Item>
      ))}
    </Segment>
  );
}
