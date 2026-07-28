import * as React from 'react';
import { cn } from './cn';

export interface AbbreviateNumberProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  /** Decimales del valor abreviado. */
  precision?: number;
  /** Locale usado para el separador decimal. */
  locale?: string;
  /** Prefijo pegado al número (`$`, `€`…). */
  prefix?: string;
  suffix?: string;
  /** Por debajo de este valor no se abrevia. */
  threshold?: number;
}

const UNITS = [
  { limit: 1e12, suffix: 'B' },
  { limit: 1e9, suffix: 'MM' },
  { limit: 1e6, suffix: 'M' },
  { limit: 1e3, suffix: 'K' },
] as const;

/**
 * Abrevia un número a su unidad más grande (12 400 → 12.4K).
 *
 * Trunca en vez de redondear: mostrar "1M" para 999 999 exageraría la cifra, y
 * en un panel de métricas eso se lee como un dato equivocado.
 */
export function abbreviateNumber(
  value: number,
  precision = 1,
  locale?: string,
  threshold = 1000,
): string {
  const abs = Math.abs(value);
  if (abs < threshold) return new Intl.NumberFormat(locale).format(value);

  const unit = UNITS.find((u) => abs >= u.limit);
  if (!unit) return new Intl.NumberFormat(locale).format(value);

  const factor = 10 ** precision;
  const scaled = Math.trunc((value / unit.limit) * factor) / factor;
  return `${new Intl.NumberFormat(locale, {
    maximumFractionDigits: precision,
  }).format(scaled)}${unit.suffix}`;
}

/** Número abreviado, con el valor exacto en el `title` para consultarlo. */
export const AbbreviateNumber = React.forwardRef<
  HTMLSpanElement,
  AbbreviateNumberProps
>(
  (
    { className, value, precision = 1, locale, prefix, suffix, threshold = 1000, ...props },
    ref,
  ) => (
    <span
      ref={ref}
      // El valor completo queda accesible al pasar el cursor: la abreviatura
      // pierde precisión y a veces hace falta el dato exacto.
      title={`${prefix ?? ''}${new Intl.NumberFormat(locale).format(value)}${suffix ?? ''}`}
      className={cn('abbreviate-number tabular-nums', className)}
      {...props}
    >
      {prefix}
      {abbreviateNumber(value, precision, locale, threshold)}
      {suffix}
    </span>
  ),
);
AbbreviateNumber.displayName = 'AbbreviateNumber';
