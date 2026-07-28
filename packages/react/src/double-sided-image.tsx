import * as React from 'react';
import { cn } from './cn';

export interface DoubleSidedImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /** Imagen para el tema claro. */
  src: string;
  /** Imagen para el tema oscuro. */
  darkSrc: string;
  alt: string;
}

/**
 * Imagen que cambia según el tema activo.
 *
 * Renderiza las dos y alterna con CSS en vez de elegir en JavaScript: así no
 * hay parpadeo en la hidratación ni depende de leer el tema en el cliente.
 */
export const DoubleSidedImage = React.forwardRef<
  HTMLImageElement,
  DoubleSidedImageProps
>(({ className, src, darkSrc, alt, ...props }, ref) => (
  <>
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={cn(
        'double-sided-image double-sided-image--light block dark:hidden',
        className,
      )}
      {...props}
    />
    <img
      src={darkSrc}
      // La copia oscura queda oculta al lector: el alt ya lo aporta la clara y
      // anunciarlo dos veces duplicaría la descripción.
      alt=""
      aria-hidden="true"
      className={cn(
        'double-sided-image double-sided-image--dark hidden dark:block',
        className,
      )}
      {...props}
    />
  </>
));
DoubleSidedImage.displayName = 'DoubleSidedImage';
