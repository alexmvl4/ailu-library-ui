import * as React from 'react';
import { Button } from './button';
import { StatusIcon } from './status-icon';
import { CloseButton } from './close-button';
import { cn } from './cn';

export interface GymGraceBannerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Días que quedan de gracia. `0` o negativo = periodo agotado. */
  daysRemaining: number;
  /** Fecha de fin del periodo, para mostrarla junto a los días. */
  endsOn?: Date | string;
  /** Nombre del plan afectado. */
  planName?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Acción principal (renovar, pagar). */
  onAction?: () => void;
  actionLabel?: React.ReactNode;
  /** Permite descartar el aviso. */
  onDismiss?: () => void;
  /** Días restantes por debajo de los cuales el aviso pasa a rojo. */
  urgentThreshold?: number;
  locale?: string;
}

/**
 * Aviso del periodo de gracia de una membresía vencida.
 *
 * El tono sube de aviso a error según se agota el plazo: un banner que se ve
 * igual el primer día que el último deja de leerse mucho antes de que importe.
 */
export const GymGraceBanner = React.forwardRef<
  HTMLDivElement,
  GymGraceBannerProps
>(
  (
    {
      className,
      daysRemaining,
      endsOn,
      planName,
      title,
      description,
      onAction,
      actionLabel = 'Renovar ahora',
      onDismiss,
      urgentThreshold = 3,
      locale = 'es-MX',
      ...props
    },
    ref,
  ) => {
    const expired = daysRemaining <= 0;
    const urgent = !expired && daysRemaining <= urgentThreshold;
    const tone: 'danger' | 'warning' = expired || urgent ? 'danger' : 'warning';

    const formattedEnd = React.useMemo(() => {
      if (!endsOn) return null;
      const date = endsOn instanceof Date ? endsOn : new Date(endsOn);
      if (Number.isNaN(date.getTime())) return null;
      return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
      }).format(date);
    }, [endsOn, locale]);

    const defaultTitle = expired
      ? 'Tu periodo de gracia terminó'
      : `Te ${daysRemaining === 1 ? 'queda' : 'quedan'} ${daysRemaining} día${
          daysRemaining === 1 ? '' : 's'
        } de gracia`;

    const defaultDescription = expired
      ? `Renueva ${planName ? `tu plan ${planName}` : 'tu membresía'} para recuperar el acceso a las clases.`
      : `${planName ? `Tu plan ${planName} venció` : 'Tu membresía venció'}. Conservas el acceso${
          formattedEnd ? ` hasta el ${formattedEnd}` : ''
        }.`;

    return (
      <div
        ref={ref}
        role={expired ? 'alert' : 'status'}
        data-tone={tone}
        data-expired={expired || undefined}
        className={cn(
          'gym-grace-banner flex items-start gap-3 rounded-2xl border p-4',
          tone === 'danger'
            ? 'border-[color-mix(in_srgb,var(--destructive)_35%,var(--border))] bg-[color-mix(in_srgb,var(--destructive)_10%,var(--card))]'
            : 'border-[color-mix(in_srgb,var(--warning)_35%,var(--border))] bg-[color-mix(in_srgb,var(--warning)_12%,var(--card))]',
          className,
        )}
        {...props}
      >
        <StatusIcon status={tone} variant="soft" size="md" />

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="gym-grace-banner__title text-sm font-medium text-foreground">
            {title ?? defaultTitle}
          </p>
          <p className="gym-grace-banner__description text-sm text-muted-foreground">
            {description ?? defaultDescription}
          </p>
          {onAction ? (
            <div className="mt-2">
              <Button
                size="sm"
                variant={tone === 'danger' ? 'danger' : 'primary'}
                onPress={onAction}
              >
                {actionLabel}
              </Button>
            </div>
          ) : null}
        </div>

        {/* El aviso no se puede descartar una vez agotado el plazo: en ese
            punto es un bloqueo de acceso, no una notificación. */}
        {onDismiss && !expired ? (
          <CloseButton onPress={onDismiss} aria-label="Descartar aviso" />
        ) : null}
      </div>
    );
  },
);
GymGraceBanner.displayName = 'GymGraceBanner';
