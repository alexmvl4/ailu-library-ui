import * as React from 'react';
import { cn } from './cn';

export interface AffixProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Distancia al borde superior al quedar fijado. */
  offsetTop?: number;
  /** Fija al borde inferior en vez de al superior. */
  offsetBottom?: number;
  /** Se dispara al cambiar entre fijado y en flujo. */
  onAffixChange?: (affixed: boolean) => void;
  /** Clases aplicadas solo mientras está fijado. */
  affixedClassName?: string;
}

/**
 * Fija su contenido al llegar al borde de la ventana.
 *
 * Usa `IntersectionObserver` sobre un centinela en vez de escuchar `scroll`:
 * el navegador avisa solo cuando el estado cambia, sin recalcular en cada
 * píxel de desplazamiento.
 */
export const Affix = React.forwardRef<HTMLDivElement, AffixProps>(
  (
    {
      className,
      affixedClassName,
      offsetTop = 0,
      offsetBottom,
      onAffixChange,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const sentinelRef = React.useRef<HTMLDivElement>(null);
    const [affixed, setAffixed] = React.useState(false);
    const isBottom = offsetBottom !== undefined;

    React.useEffect(() => {
      const sentinel = sentinelRef.current;
      if (!sentinel || typeof IntersectionObserver === 'undefined') return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          const next = !entry?.isIntersecting;
          setAffixed((prev) => {
            if (prev !== next) onAffixChange?.(next);
            return next;
          });
        },
        {
          // El margen desplaza la línea de disparo justo al offset pedido, para
          // que el cambio ocurra donde el elemento se pega, no antes.
          rootMargin: isBottom
            ? `0px 0px -${offsetBottom}px 0px`
            : `-${offsetTop}px 0px 0px 0px`,
          threshold: 0,
        },
      );
      observer.observe(sentinel);
      return () => observer.disconnect();
    }, [offsetTop, offsetBottom, isBottom, onAffixChange]);

    return (
      <>
        <div ref={sentinelRef} aria-hidden="true" className="affix__sentinel h-0" />
        <div
          ref={ref}
          data-affixed={affixed || undefined}
          className={cn('affix sticky z-30', className, affixed && affixedClassName)}
          style={{
            ...(isBottom ? { bottom: offsetBottom } : { top: offsetTop }),
            ...style,
          }}
          {...props}
        >
          {children}
        </div>
      </>
    );
  },
);
Affix.displayName = 'Affix';
