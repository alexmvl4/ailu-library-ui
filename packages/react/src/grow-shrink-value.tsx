import * as React from 'react';
import { cn } from './cn';

export interface GrowShrinkValueProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Variación. Positiva crece, negativa decrece, `0` es neutro. */
  value: number;
  /** Muestra el valor como porcentaje. */
  suffix?: string;
  prefix?: string;
  /** Decimales mostrados. */
  precision?: number;
  locale?: string;
  /**
   * Invierte los colores: para métricas donde subir es malo (bajas, gasto,
   * lesiones), verde y rojo significan lo contrario.
   */
  inverted?: boolean;
  showIcon?: boolean;
  /** Oculta el signo delante del número. */
  hideSign?: boolean;
}

const Arrow = ({ up }: { up: boolean }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={up ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} />
  </svg>
);

/** Variación de una métrica, con flecha y color según crezca o decrezca. */
export const GrowShrinkValue = React.forwardRef<
  HTMLSpanElement,
  GrowShrinkValueProps
>(
  (
    {
      className,
      value,
      prefix,
      suffix,
      precision = 1,
      locale,
      inverted = false,
      showIcon = true,
      hideSign = false,
      ...props
    },
    ref,
  ) => {
    const grows = value > 0;
    const flat = value === 0;
    const positive = inverted ? !grows : grows;

    const formatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
      // El signo lo pone el componente, salvo que se oculte a propósito.
      signDisplay: hideSign ? 'never' : 'exceptZero',
    }).format(value);

    return (
      <span
        ref={ref}
        data-direction={flat ? 'flat' : grows ? 'grow' : 'shrink'}
        className={cn(
          'grow-shrink-value inline-flex items-center gap-0.5 text-sm font-medium tabular-nums',
          flat
            ? 'text-muted-foreground'
            : positive
              ? 'text-success'
              : 'text-destructive',
          className,
        )}
        {...props}
      >
        {showIcon && !flat ? <Arrow up={grows} /> : null}
        {prefix}
        {formatted}
        {suffix}
      </span>
    );
  },
);
GrowShrinkValue.displayName = 'GrowShrinkValue';
