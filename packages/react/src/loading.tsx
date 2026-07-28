import * as React from 'react';
import { Spinner } from './spinner';
import { cn } from './cn';

export type LoadingType = 'default' | 'cover' | 'page';

export interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cuando es `false`, renderiza `children` sin envoltorio de carga. */
  loading: boolean;
  /**
   * `default` sustituye el contenido; `cover` lo mantiene bajo un velo;
   * `page` ocupa el alto de la ventana.
   */
  type?: LoadingType;
  /** Indicador propio. Por defecto un Spinner. */
  spinner?: React.ReactNode;
  message?: React.ReactNode;
  /** Milisegundos antes de mostrar el indicador. */
  delay?: number;
}

/**
 * Envuelve contenido y muestra un indicador mientras carga.
 *
 * El `delay` evita el parpadeo: en una respuesta de 80 ms, mostrar y ocultar el
 * spinner de inmediato se percibe como un fallo visual, no como carga.
 */
export const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  (
    { className, loading, type = 'default', spinner, message, delay = 0, children, ...props },
    ref,
  ) => {
    const [visible, setVisible] = React.useState(delay === 0 && loading);

    React.useEffect(() => {
      if (!loading) {
        setVisible(false);
        return;
      }
      if (delay === 0) {
        setVisible(true);
        return;
      }
      const id = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(id);
    }, [loading, delay]);

    const indicator = (
      <span className="flex flex-col items-center gap-2">
        {spinner ?? <Spinner size={type === 'page' ? 'xl' : 'lg'} label="Cargando" />}
        {message ? <span className="text-sm text-muted-foreground">{message}</span> : null}
      </span>
    );

    if (!loading) return <>{children}</>;

    if (type === 'cover') {
      return (
        <div ref={ref} className={cn('loading relative', className)} aria-busy {...props}>
          {children}
          {visible ? (
            <span className="absolute inset-0 z-20 grid place-items-center rounded-[inherit] bg-[color-mix(in_srgb,var(--card)_70%,transparent)] backdrop-blur-[1px]">
              {indicator}
            </span>
          ) : null}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="status"
        aria-busy="true"
        className={cn(
          'loading grid place-items-center',
          type === 'page' ? 'min-h-[60vh]' : 'py-10',
          className,
        )}
        {...props}
      >
        {visible ? indicator : null}
      </div>
    );
  },
);
Loading.displayName = 'Loading';
