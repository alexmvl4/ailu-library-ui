import * as React from 'react';
import { cn } from './cn';

export interface StickyFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Reparte el contenido a los extremos. */
  spread?: boolean;
  /** Añade sombra superior para despegarlo del contenido. */
  elevated?: boolean;
  /** Fija a la ventana en vez de al contenedor con scroll. */
  isFixed?: boolean;
}

/**
 * Pie fijo para barras de acciones de formularios largos.
 *
 * Reserva el área segura inferior (`env(safe-area-inset-bottom)`): en móviles
 * con barra de gestos, sin ella los botones quedan justo debajo de la franja
 * del sistema y son difíciles de pulsar.
 */
export const StickyFooter = React.forwardRef<HTMLDivElement, StickyFooterProps>(
  (
    { className, spread = false, elevated = true, isFixed = false, style, children, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        'sticky-footer bottom-0 z-30 flex items-center gap-2 border-t border-border bg-card px-4 py-3',
        isFixed ? 'fixed inset-x-0' : 'sticky',
        spread ? 'justify-between' : 'justify-end',
        elevated && 'shadow-[0_-4px_16px_-8px_rgba(0,0,0,0.15)]',
        className,
      )}
      style={{
        paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  ),
);
StickyFooter.displayName = 'StickyFooter';
