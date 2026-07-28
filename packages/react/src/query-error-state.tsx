import * as React from 'react';
import { Button } from './button';
import { StatusIcon } from './status-icon';
import { cn } from './cn';

/** Clase de fallo, que determina el mensaje y si tiene sentido reintentar. */
export type QueryErrorKind =
  | 'network'
  | 'notFound'
  | 'forbidden'
  | 'server'
  | 'unknown';

export interface QueryErrorStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Error capturado. Se usa para deducir `kind` si no se pasa. */
  error?: unknown;
  kind?: QueryErrorKind;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Handler de reintento. Sin él no se muestra el botón. */
  onRetry?: () => void;
  retryLabel?: React.ReactNode;
  /** Acción secundaria (volver, ir al inicio…). */
  secondaryAction?: React.ReactNode;
  isRetrying?: boolean;
  /** Compacto para incrustarlo dentro de una tarjeta o panel. */
  size?: 'inline' | 'page';
  /** Muestra el detalle técnico en un bloque plegable. */
  showDetails?: boolean;
}

const copy: Record<
  QueryErrorKind,
  { title: string; description: string; retryable: boolean }
> = {
  network: {
    title: 'Sin conexión',
    description: 'No pudimos contactar con el servidor. Revisa tu conexión.',
    retryable: true,
  },
  notFound: {
    title: 'No encontrado',
    description: 'El recurso que buscas no existe o fue eliminado.',
    retryable: false,
  },
  forbidden: {
    title: 'Sin permiso',
    description: 'Tu cuenta no tiene acceso a esta información.',
    retryable: false,
  },
  server: {
    title: 'Error del servidor',
    description: 'Algo falló de nuestro lado. Inténtalo de nuevo en un momento.',
    retryable: true,
  },
  unknown: {
    title: 'Algo salió mal',
    description: 'No pudimos cargar la información.',
    retryable: true,
  },
};

/**
 * Deduce la clase de fallo a partir del error.
 *
 * Reconoce `status`/`statusCode` (fetch, axios y la mayoría de clientes HTTP) y
 * el TypeError que lanza `fetch` cuando la petición ni siquiera sale.
 */
export function inferErrorKind(error: unknown): QueryErrorKind {
  if (!error) return 'unknown';
  const status =
    typeof error === 'object' && error !== null
      ? ((error as { status?: number; statusCode?: number }).status ??
        (error as { statusCode?: number }).statusCode)
      : undefined;

  if (status === 404) return 'notFound';
  if (status === 401 || status === 403) return 'forbidden';
  if (typeof status === 'number' && status >= 500) return 'server';
  if (error instanceof TypeError) return 'network';
  return 'unknown';
}

/** Estado de error de una consulta de datos, con reintento. */
export const QueryErrorState = React.forwardRef<
  HTMLDivElement,
  QueryErrorStateProps
>(
  (
    {
      className,
      error,
      kind,
      title,
      description,
      onRetry,
      retryLabel = 'Reintentar',
      secondaryAction,
      isRetrying = false,
      size = 'inline',
      showDetails = false,
      ...props
    },
    ref,
  ) => {
    const resolved = kind ?? inferErrorKind(error);
    const preset = copy[resolved];
    const detail =
      error instanceof Error ? error.message : error ? String(error) : null;

    return (
      <div
        ref={ref}
        role="alert"
        data-kind={resolved}
        className={cn(
          'query-error-state flex flex-col items-center gap-3 text-center',
          size === 'page' ? 'px-6 py-16' : 'px-4 py-8',
          className,
        )}
        {...props}
      >
        <StatusIcon
          status={resolved === 'forbidden' ? 'warning' : 'danger'}
          variant="soft"
          size="lg"
        />
        <div className="flex flex-col gap-1">
          <p
            className={cn(
              'query-error-state__title font-medium text-foreground',
              size === 'page' ? 'text-lg' : 'text-sm',
            )}
          >
            {title ?? preset.title}
          </p>
          <p className="query-error-state__description max-w-sm text-sm text-muted-foreground">
            {description ?? preset.description}
          </p>
        </div>

        {showDetails && detail ? (
          <details className="w-full max-w-sm text-left">
            <summary className="cursor-pointer text-xs text-muted-foreground">
              Detalle técnico
            </summary>
            <pre className="mt-1 overflow-x-auto rounded-md bg-muted p-2 text-xs text-muted-foreground">
              {detail}
            </pre>
          </details>
        ) : null}

        {(onRetry && preset.retryable) || secondaryAction ? (
          <div className="flex items-center gap-2">
            {secondaryAction}
            {/* Sin reintento en 404/403: repetir la misma petición devolvería
                el mismo error y el botón solo generaría falsas esperanzas. */}
            {onRetry && preset.retryable ? (
              <Button size="sm" isPending={isRetrying} onPress={onRetry}>
                {retryLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);
QueryErrorState.displayName = 'QueryErrorState';
