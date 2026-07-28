import * as React from 'react';
import { Chip, type ChipProps } from './chip';
import { cn } from './cn';

/** Estados operativos del dominio, no colores. */
export type StatusTagStatus =
  | 'active'
  | 'pending'
  | 'grace'
  | 'expired'
  | 'suspended'
  | 'cancelled';

export interface StatusTagProps
  extends Omit<ChipProps, 'color' | 'variant' | 'children'> {
  status: StatusTagStatus;
  /** Sustituye la etiqueta por defecto del estado. */
  label?: React.ReactNode;
  /** Oculta el punto de color inicial. */
  hideDot?: boolean;
}

/**
 * Mapa único de estado → color y etiqueta.
 *
 * Centralizarlo aquí es el punto del componente: si cada pantalla eligiera el
 * color del chip por su cuenta, el mismo estado acabaría pintado distinto según
 * dónde aparezca.
 */
const statusMap: Record<
  StatusTagStatus,
  { color: NonNullable<ChipProps['color']>; label: string }
> = {
  active: { color: 'success', label: 'Activa' },
  pending: { color: 'accent', label: 'Pendiente' },
  grace: { color: 'warning', label: 'En gracia' },
  expired: { color: 'danger', label: 'Vencida' },
  suspended: { color: 'warning', label: 'Suspendida' },
  cancelled: { color: 'default', label: 'Cancelada' },
};

const dotColors: Record<NonNullable<ChipProps['color']>, string> = {
  default: 'bg-muted-foreground',
  accent: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
};

/** Etiqueta de estado operativo, con color y texto derivados del propio estado. */
export const StatusTag = React.forwardRef<HTMLSpanElement, StatusTagProps>(
  ({ status, label, hideDot = false, size = 'sm', startContent, ...props }, ref) => {
    const { color, label: defaultLabel } = statusMap[status];
    return (
      <Chip
        ref={ref}
        color={color}
        variant="soft"
        size={size}
        data-status={status}
        startContent={
          startContent ??
          (hideDot ? undefined : (
            <span
              aria-hidden="true"
              className={cn('size-1.5 shrink-0 rounded-full', dotColors[color])}
            />
          ))
        }
        {...props}
      >
        {label ?? defaultLabel}
      </Chip>
    );
  },
);
StatusTag.displayName = 'StatusTag';
