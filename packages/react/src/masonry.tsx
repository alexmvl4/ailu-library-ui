import * as React from 'react';
import { cn } from './cn';

export interface MasonryProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Columnas en el punto de ruptura más ancho. */
  columns?: 2 | 3 | 4 | 5;
  /** Separación entre elementos. */
  gap?: 'sm' | 'md' | 'lg';
}

const columnClasses: Record<number, string> = {
  2: 'masonry--2 columns-1 sm:columns-2',
  3: 'masonry--3 columns-1 sm:columns-2 lg:columns-3',
  4: 'masonry--4 columns-1 sm:columns-2 lg:columns-3 xl:columns-4',
  5: 'masonry--5 columns-1 sm:columns-2 lg:columns-3 xl:columns-5',
};

const gaps: Record<NonNullable<MasonryProps['gap']>, string> = {
  sm: 'gap-2 [&>*]:mb-2',
  md: 'gap-4 [&>*]:mb-4',
  lg: 'gap-6 [&>*]:mb-6',
};

/**
 * Rejilla de altura irregular en columnas.
 *
 * Usa `columns` de CSS en vez de calcular posiciones en JavaScript: no necesita
 * medir nada y reacciona al redimensionar por sí solo. A cambio, el orden de
 * lectura es por columna, no por fila — irrelevante para galerías, pero a tener
 * en cuenta si la secuencia importa.
 */
export const Masonry = React.forwardRef<HTMLDivElement, MasonryProps>(
  ({ className, columns = 3, gap = 'md', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'masonry w-full',
        columnClasses[columns],
        gaps[gap],
        // `break-inside-avoid` impide que un elemento se parta entre columnas.
        '[&>*]:break-inside-avoid',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
Masonry.displayName = 'Masonry';
