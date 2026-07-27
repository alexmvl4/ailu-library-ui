import * as React from 'react';
import { cn } from './cn';

/** Color semántico del alert. */
export type AlertColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/** Estilo visual del alert. */
export type AlertVariant =
  | 'surface'
  | 'soft'
  | 'outline'
  // Alias retrocompatibles (se traducen a color).
  | 'default'
  | 'info'
  | 'success'
  | 'warning'
  | 'destructive';

const legacyVariants: Record<string, AlertColor> = {
  default: 'default',
  info: 'accent',
  success: 'success',
  warning: 'warning',
  destructive: 'danger',
};

const tones: Record<AlertColor, { fg: string; soft: string; border: string }> = {
  default: {
    fg: 'var(--foreground)',
    soft: 'color-mix(in srgb, var(--foreground) 5%, var(--card))',
    border: 'var(--border)',
  },
  accent: {
    fg: 'var(--primary)',
    soft: 'color-mix(in srgb, var(--primary) 10%, var(--card))',
    border: 'color-mix(in srgb, var(--primary) 35%, transparent)',
  },
  success: {
    fg: 'var(--success)',
    soft: 'color-mix(in srgb, var(--success) 10%, var(--card))',
    border: 'color-mix(in srgb, var(--success) 35%, transparent)',
  },
  warning: {
    fg: 'var(--warning)',
    soft: 'color-mix(in srgb, var(--warning) 14%, var(--card))',
    border: 'color-mix(in srgb, var(--warning) 40%, transparent)',
  },
  danger: {
    fg: 'var(--destructive)',
    soft: 'color-mix(in srgb, var(--destructive) 10%, var(--card))',
    border: 'color-mix(in srgb, var(--destructive) 35%, transparent)',
  },
};

/** Iconos por defecto del indicador, uno por color. */
function DefaultIcon({ color }: { color: AlertColor }) {
  const paths: Record<AlertColor, React.ReactNode> = {
    default: <path d="M12 8h.01M11 12h1v4h1" />,
    accent: <path d="M12 8h.01M11 12h1v4h1" />,
    success: <path d="m8 12 3 3 5-6" />,
    warning: <path d="M12 8v5M12 16h.01" />,
    danger: <path d="M15 9l-6 6M9 9l6 6" />,
  };

  return (
    <svg
      data-slot="alert-default-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="box-content size-4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      {paths[color]}
    </svg>
  );
}

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Color semántico. */
  color?: AlertColor;
  /** Estilo visual; acepta los alias antiguos. */
  variant?: AlertVariant;
  /** Título del mensaje. */
  title?: React.ReactNode;
  /** Texto secundario. */
  description?: React.ReactNode;
  /** Indicador propio; por defecto el icono del color. */
  icon?: React.ReactNode;
  /** Oculta el indicador. */
  hideIcon?: boolean;
  /** Acción a la derecha (botón, enlace…). */
  action?: React.ReactNode;
  /** Muestra el botón de cierre y se llama al pulsarlo. */
  onClose?: () => void;
}

const AlertRoot = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      color = 'default',
      variant = 'surface',
      title,
      description,
      icon,
      hideIcon = false,
      action,
      onClose,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const legacyColor = legacyVariants[variant as string];
    const resolvedColor = legacyColor ?? color;
    const resolvedVariant = legacyColor ? 'soft' : (variant as string);
    const tone = tones[resolvedColor];

    const background =
      resolvedVariant === 'surface'
        ? 'var(--card)'
        : resolvedVariant === 'outline'
          ? 'transparent'
          : tone.soft;

    return (
      <div
        ref={ref}
        role="alert"
        data-color={resolvedColor}
        data-variant={resolvedVariant}
        style={
          {
            '--alert-fg': tone.fg,
            '--alert-bg': background,
            '--alert-border':
              resolvedVariant === 'surface' ? 'var(--border)' : tone.border,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          'alert flex w-full flex-row items-start justify-start gap-4 rounded-3xl border px-4 py-3',
          'border-[var(--alert-border)] bg-[var(--alert-bg)] shadow-soft',
          `alert--${resolvedColor} alert--${resolvedVariant}`,
          className,
        )}
        {...props}
      >
        {hideIcon ? null : (
          <span
            data-slot="alert-indicator"
            className="alert__indicator flex items-center justify-center p-1 text-[var(--alert-fg)] select-none"
          >
            {icon ?? <DefaultIcon color={resolvedColor} />}
          </span>
        )}

        <div className="alert__content flex h-full grow flex-col items-start">
          {title ? <AlertTitle>{title}</AlertTitle> : null}
          {description ? (
            <AlertDescription>{description}</AlertDescription>
          ) : null}
          {children}
        </div>

        {action}

        {onClose ? (
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className={cn(
              'alert__close mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground opacity-70 outline-none',
              '[transition:opacity_150ms_ease-out,transform_150ms_ease-out] hover:opacity-100 active:scale-90 motion-reduce:transition-none',
              'focus-visible:ring-2 focus-visible:ring-ring',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="size-3.5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : null}
      </div>
    );
  },
);
AlertRoot.displayName = 'Alert';

export const AlertTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn(
      'alert__title text-sm leading-6 font-medium text-[var(--alert-fg)]',
      className,
    )}
    {...props}
  />
));
AlertTitle.displayName = 'Alert.Title';

export const AlertDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('alert__description text-sm text-muted-foreground', className)}
    {...props}
  />
));
AlertDescription.displayName = 'Alert.Description';

export const AlertIndicator = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="alert-indicator"
    className={cn(
      'alert__indicator flex items-center justify-center p-1 text-[var(--alert-fg)] select-none',
      className,
    )}
    {...props}
  />
));
AlertIndicator.displayName = 'Alert.Indicator';

export const AlertContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'alert__content flex h-full grow flex-col items-start',
      className,
    )}
    {...props}
  />
));
AlertContent.displayName = 'Alert.Content';

type AlertComponent = typeof AlertRoot & {
  Root: typeof AlertRoot;
  Title: typeof AlertTitle;
  Description: typeof AlertDescription;
  Indicator: typeof AlertIndicator;
  Content: typeof AlertContent;
};

export const Alert = Object.assign(AlertRoot, {
  Root: AlertRoot,
  Title: AlertTitle,
  Description: AlertDescription,
  Indicator: AlertIndicator,
  Content: AlertContent,
}) as AlertComponent;
