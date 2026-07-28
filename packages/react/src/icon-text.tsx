import * as React from 'react';
import { cn } from './cn';

export interface IconTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon: React.ReactNode;
  /** Coloca el icono después del texto. */
  iconPosition?: 'start' | 'end';
  /** Color del icono. Por defecto hereda el del texto. */
  iconColor?: string;
  gap?: 'sm' | 'md';
  /** El texto se corta con puntos suspensivos si no cabe. */
  truncate?: boolean;
}

/**
 * Texto acompañado de un icono, alineados en su línea base visual.
 *
 * El icono va siempre `aria-hidden`: es decorativo respecto al texto que
 * acompaña, y anunciarlo duplicaría la información en el lector de pantalla.
 */
export const IconText = React.forwardRef<HTMLSpanElement, IconTextProps>(
  (
    {
      className,
      icon,
      iconPosition = 'start',
      iconColor,
      gap = 'sm',
      truncate = false,
      children,
      ...props
    },
    ref,
  ) => {
    const glyph = (
      <span
        aria-hidden="true"
        className="icon-text__icon flex shrink-0 items-center"
        style={{ color: iconColor }}
      >
        {icon}
      </span>
    );

    return (
      <span
        ref={ref}
        className={cn(
          'icon-text inline-flex min-w-0 items-center',
          gap === 'sm' ? 'gap-1.5' : 'gap-2',
          className,
        )}
        {...props}
      >
        {iconPosition === 'start' ? glyph : null}
        <span className={cn('min-w-0', truncate && 'truncate')}>{children}</span>
        {iconPosition === 'end' ? glyph : null}
      </span>
    );
  },
);
IconText.displayName = 'IconText';
