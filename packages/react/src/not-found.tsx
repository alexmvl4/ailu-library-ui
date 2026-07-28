import * as React from 'react';

import { cn } from './cn';

export interface NotFoundProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Código mostrado en grande. */
  code?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Ilustración sobre el texto. Sustituye al código. */
  illustration?: React.ReactNode;
  /** Acción principal. */
  action?: React.ReactNode;
  /** Enlace de vuelta. Se renderiza si no hay `action`. */
  homeHref?: string;
  homeLabel?: React.ReactNode;
  size?: 'inline' | 'page';
}

/**
 * Pantalla de recurso inexistente (404) o ruta desconocida.
 *
 * Frente a `QueryErrorState` —que reporta el fallo de una consulta dentro de
 * una vista— ésta ocupa la pantalla completa y no ofrece reintento: repetir la
 * navegación daría el mismo resultado.
 */
export const NotFound = React.forwardRef<HTMLDivElement, NotFoundProps>(
  (
    {
      className,
      code = '404',
      title = 'Página no encontrada',
      description = 'La dirección que abriste no existe o cambió de sitio.',
      illustration,
      action,
      homeHref = '/',
      homeLabel = 'Volver al inicio',
      size = 'page',
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="region"
      aria-label={typeof title === 'string' ? title : 'No encontrado'}
      className={cn(
        'not-found flex flex-col items-center justify-center gap-4 text-center',
        size === 'page' ? 'min-h-[60vh] px-6' : 'px-4 py-12',
        className,
      )}
      {...props}
    >
      {illustration ?? (
        <span
          aria-hidden="true"
          className="not-found__code text-6xl font-semibold tracking-tight text-muted-foreground/40"
        >
          {code}
        </span>
      )}
      <div className="flex flex-col gap-1">
        <p className="not-found__title text-lg font-medium text-foreground">{title}</p>
        <p className="not-found__description max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      {/* Ancla, no botón: es navegación, así que debe poder abrirse en otra
          pestaña y ser reconocible como enlace por el lector de pantalla. */}
      {action ?? (
        <a
          href={homeHref}
          className="inline-flex h-9 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-on-primary no-underline transition-colors hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {homeLabel}
        </a>
      )}
    </div>
  ),
);
NotFound.displayName = 'NotFound';
