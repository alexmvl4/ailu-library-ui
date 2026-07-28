import * as React from 'react';
import { cn } from './cn';

export type ScrollBarOrientation = 'vertical' | 'horizontal';

export type ScrollBarVisibility =
  | 'auto'
  | 'both'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'none';

export interface ScrollBarProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: ScrollBarOrientation;
  variant?: 'fade';
  /** Tamaño del degradado en píxeles. */
  size?: number;
  /** Margen de scroll antes de mostrar la sombra. */
  offset?: number;
  /** Oculta la barra nativa y deja solo las sombras. */
  hideScrollBar?: boolean;
  /** Desactiva la detección: no se dibuja ninguna sombra. */
  isEnabled?: boolean;
  /** Fuerza qué sombras se ven. `auto` las deduce de la posición. */
  visibility?: ScrollBarVisibility;
  onVisibilityChange?: (visibility: ScrollBarVisibility) => void;
}

/**
 * Contenedor con scroll que difumina los bordes por los que aún queda
 * contenido, señalando que hay más de lo visible.
 *
 * Las sombras se dibujan con `mask-image` sobre el propio contenedor en vez de
 * con capas superpuestas: así funcionan sobre cualquier fondo, incluido uno con
 * imagen o degradado, sin tener que replicarlo.
 */
export const ScrollBar = React.forwardRef<HTMLDivElement, ScrollBarProps>(
  (
    {
      className,
      orientation = 'vertical',
      variant = 'fade',
      size = 40,
      offset = 0,
      hideScrollBar = false,
      isEnabled = true,
      visibility = 'auto',
      onVisibilityChange,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);
    const [detected, setDetected] = React.useState<ScrollBarVisibility>('none');

    const isVertical = orientation === 'vertical';

    React.useEffect(() => {
      const node = innerRef.current;
      if (!node || !isEnabled || visibility !== 'auto') return;

      const measure = () => {
        const start = isVertical ? node.scrollTop : node.scrollLeft;
        const total = isVertical ? node.scrollHeight : node.scrollWidth;
        const view = isVertical ? node.clientHeight : node.clientWidth;
        const atStart = start <= offset;
        // -1 absorbe el redondeo subpíxel: sin él la sombra final nunca
        // desaparece del todo al llegar abajo.
        const atEnd = start + view >= total - offset - 1;
        const next: ScrollBarVisibility =
          atStart && atEnd
            ? 'none'
            : atStart
              ? isVertical
                ? 'bottom'
                : 'right'
              : atEnd
                ? isVertical
                  ? 'top'
                  : 'left'
                : 'both';
        setDetected((prev) => {
          if (prev !== next) onVisibilityChange?.(next);
          return next;
        });
      };

      measure();
      node.addEventListener('scroll', measure, { passive: true });
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      return () => {
        node.removeEventListener('scroll', measure);
        observer.disconnect();
      };
    }, [isEnabled, isVertical, offset, visibility, onVisibilityChange]);

    const active = !isEnabled
      ? 'none'
      : visibility === 'auto'
        ? detected
        : visibility;

    const showStart =
      active === 'both' || active === (isVertical ? 'top' : 'left');
    const showEnd =
      active === 'both' || active === (isVertical ? 'bottom' : 'right');

    /**
     * La máscara va de transparente a opaco en los bordes con contenido
     * oculto; los tramos sin sombra se dejan opacos desde el píxel 0.
     */
    const mask = (() => {
      if (variant !== 'fade' || (!showStart && !showEnd)) return undefined;
      const dir = isVertical ? 'to bottom' : 'to right';
      const stops = [
        showStart ? `transparent 0, #000 ${size}px` : '#000 0',
        showEnd ? `#000 calc(100% - ${size}px), transparent 100%` : '#000 100%',
      ].join(', ');
      return `linear-gradient(${dir}, ${stops})`;
    })();

    return (
      <div
        ref={innerRef}
        data-orientation={orientation}
        data-visibility={active}
        className={cn(
          'scroll-bar',
          isVertical ? 'overflow-y-auto' : 'overflow-x-auto',
          hideScrollBar &&
            'scroll-bar--hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          className,
        )}
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  },
);
ScrollBar.displayName = 'ScrollBar';
