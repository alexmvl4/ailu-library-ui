import * as React from 'react';
import { cn } from './cn';

export type StatusIconStatus =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral';

export type StatusIconSize = 'sm' | 'md' | 'lg';
export type StatusIconVariant = 'soft' | 'solid' | 'plain';

export interface StatusIconProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  status?: StatusIconStatus;
  size?: StatusIconSize;
  variant?: StatusIconVariant;
  /** Sustituye al glifo por defecto del estado. */
  icon?: React.ReactNode;
  /**
   * Texto para lectores de pantalla. Sin él el icono se marca decorativo,
   * lo correcto cuando el estado ya se explica en el texto adyacente.
   */
  label?: string;
}

const sizes: Record<StatusIconSize, string> = {
  sm: 'status-icon--sm size-5 [&_svg]:size-3',
  md: 'status-icon--md size-7 [&_svg]:size-4',
  lg: 'status-icon--lg size-9 [&_svg]:size-5',
};

/** Token de color por estado, alineado con el resto de la librería. */
const tones: Record<StatusIconStatus, { color: string; soft: string }> = {
  success: { color: 'var(--success)', soft: 'color-mix(in srgb, var(--success) 16%, var(--card))' },
  warning: { color: 'var(--warning)', soft: 'color-mix(in srgb, var(--warning) 20%, var(--card))' },
  danger: { color: 'var(--destructive)', soft: 'color-mix(in srgb, var(--destructive) 16%, var(--card))' },
  info: { color: 'var(--info)', soft: 'color-mix(in srgb, var(--info) 16%, var(--card))' },
  neutral: { color: 'var(--muted-foreground)', soft: 'var(--muted)' },
};

const svg = (path: React.ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

const glyphs: Record<StatusIconStatus, React.ReactNode> = {
  success: svg(<path d="M20 6 9 17l-5-5" />),
  warning: svg(<path d="M12 8v5M12 17h.01" />),
  danger: svg(<path d="M18 6 6 18M6 6l12 12" />),
  info: svg(<path d="M12 16v-5M12 8h.01" />),
  neutral: svg(<path d="M5 12h14" />),
};

const foregrounds: Record<StatusIconStatus, string> = {
  success: 'var(--success-foreground)',
  warning: 'var(--warning-foreground)',
  danger: 'var(--destructive-foreground)',
  info: 'var(--info-foreground)',
  neutral: 'var(--card)',
};

/**
 * Icono circular de estado para listados, filas de tabla y resúmenes.
 *
 * Frente a `Alert` —un bloque de mensaje— aquí solo se comunica el estado en sí,
 * pensado para repetirse muchas veces en poco espacio.
 */
export const StatusIcon = React.forwardRef<HTMLSpanElement, StatusIconProps>(
  (
    {
      className,
      status = 'info',
      size = 'md',
      variant = 'soft',
      icon,
      label,
      style,
      ...props
    },
    ref,
  ) => {
    const tone = tones[status];
    return (
      <span
        ref={ref}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        data-status={status}
        data-variant={variant}
        className={cn(
          'status-icon inline-grid shrink-0 place-items-center rounded-full',
          sizes[size],
          className,
        )}
        style={{
          backgroundColor:
            variant === 'solid'
              ? tone.color
              : variant === 'soft'
                ? tone.soft
                : 'transparent',
          color: variant === 'solid' ? foregrounds[status] : tone.color,
          ...style,
        }}
        {...props}
      >
        {icon ?? glyphs[status]}
      </span>
    );
  },
);
StatusIcon.displayName = 'StatusIcon';
