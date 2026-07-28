import * as React from 'react';
import { CustomFormatInput, type CustomFormatInputProps } from './custom-format-input';

export interface NumericInputProps
  extends Omit<CustomFormatInputProps, 'format' | 'parse' | 'onValueChange' | 'value' | 'defaultValue'> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  /** Decimales permitidos. */
  precision?: number;
  /** Separador de miles en la vista. */
  thousandSeparator?: boolean;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  locale?: string;
}

/**
 * Campo numérico con separadores de miles, prefijo y sufijo.
 *
 * Emite `number | null`, no una cadena: el consumidor no debería tener que
 * parsear ni preocuparse por el separador decimal del locale.
 */
export const NumericInput = React.forwardRef<HTMLInputElement, NumericInputProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      precision = 2,
      thousandSeparator = true,
      prefix,
      suffix,
      min,
      max,
      locale,
      ...props
    },
    ref,
  ) => {
    const toRaw = (v: number | null | undefined) =>
      v === null || v === undefined || Number.isNaN(v) ? '' : String(v);

    const format = React.useCallback(
      (raw: string) => {
        if (raw === '' || raw === '-') return raw;
        const num = Number(raw);
        if (!Number.isFinite(num)) return raw;
        const body = new Intl.NumberFormat(locale, {
          useGrouping: thousandSeparator,
          maximumFractionDigits: precision,
        }).format(num);
        return `${prefix ?? ''}${body}${suffix ?? ''}`;
      },
      [locale, thousandSeparator, precision, prefix, suffix],
    );

    /** Deja pasar solo dígitos, un signo inicial y un separador decimal. */
    const parse = React.useCallback(
      (input: string) => {
        const cleaned = input.replace(/[^\d.,-]/g, '').replace(',', '.');
        const negative = cleaned.startsWith('-');
        const digits = cleaned.replace(/-/g, '');
        const [whole = '', ...rest] = digits.split('.');
        const decimals = rest.join('').slice(0, precision);
        const joined = rest.length > 0 ? `${whole}.${decimals}` : whole;
        return `${negative ? '-' : ''}${joined}`;
      },
      [precision],
    );

    return (
      <CustomFormatInput
        ref={ref}
        inputMode="decimal"
        value={value !== undefined ? toRaw(value) : undefined}
        defaultValue={toRaw(defaultValue)}
        format={format}
        parse={parse}
        onValueChange={(raw) => {
          if (raw === '' || raw === '-') {
            onValueChange?.(null);
            return;
          }
          const num = Number(raw);
          if (!Number.isFinite(num)) return;
          // Los límites se aplican al emitir, no al teclear: recortar mientras
          // se escribe impediría llegar a "150" pasando por "1" con min=10.
          if (min !== undefined && num < min) return;
          if (max !== undefined && num > max) return;
          onValueChange?.(num);
        }}
        {...props}
      />
    );
  },
);
NumericInput.displayName = 'NumericInput';
