import * as React from 'react';
import { cn } from './cn';

export type FlagIconSize = 'sm' | 'md' | 'lg';

export interface FlagIconProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Código ISO 3166-1 alfa-2 (`MX`, `US`, `ES`…). No distingue mayúsculas. */
  country: string;
  size?: FlagIconSize;
  /**
   * Nombre accesible. Sin él la bandera se marca decorativa, lo correcto
   * cuando el país ya aparece escrito al lado.
   */
  label?: string;
  /** Recorta la bandera en círculo. */
  rounded?: boolean;
}

const sizes: Record<FlagIconSize, string> = {
  sm: 'flag-icon--sm h-3 w-4 text-[10px]',
  md: 'flag-icon--md h-4 w-6 text-xs',
  lg: 'flag-icon--lg h-6 w-8 text-sm',
};

/** Punto de código base de los Regional Indicator Symbols (🇦 = U+1F1E6). */
const REGIONAL_INDICATOR_BASE = 0x1f1e6;
const LETTER_A = 'A'.charCodeAt(0);

/**
 * Convierte un código ISO en su emoji de bandera.
 *
 * Se usa emoji en vez de sprites o SVGs por país: son ~250 imágenes que
 * hincharían el paquete, y el sistema operativo ya trae los glifos.
 */
export function countryToEmoji(country: string): string | null {
  const code = country.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return String.fromCodePoint(
    ...[...code].map((c) => REGIONAL_INDICATOR_BASE + (c.charCodeAt(0) - LETTER_A)),
  );
}

/**
 * Bandera de país a partir de su código ISO.
 *
 * Si el código es inválido —o la plataforma no dibuja el emoji, como Windows—
 * cae al propio código en texto, que sigue identificando el país.
 */
export const FlagIcon = React.forwardRef<HTMLSpanElement, FlagIconProps>(
  ({ className, country, size = 'md', label, rounded = false, ...props }, ref) => {
    const emoji = countryToEmoji(country);
    const code = country.trim().toUpperCase();

    return (
      <span
        ref={ref}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        data-country={code}
        className={cn(
          'flag-icon inline-grid shrink-0 place-items-center overflow-hidden leading-none',
          sizes[size],
          rounded ? 'rounded-full' : 'rounded-[2px]',
          !emoji && 'bg-muted font-medium text-muted-foreground',
          className,
        )}
        {...props}
      >
        {emoji ?? code}
      </span>
    );
  },
);
FlagIcon.displayName = 'FlagIcon';
