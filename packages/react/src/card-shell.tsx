import * as React from 'react';
import { Card, type CardProps } from './card';
import { Skeleton } from './skeleton';
import { cn } from './cn';

export interface CardShellProps
  extends Omit<CardProps, 'title' | 'children'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Acciones alineadas a la derecha del encabezado (botones, menús). */
  actions?: React.ReactNode;
  /** Pie de la tarjeta. */
  footer?: React.ReactNode;
  /** Sustituye el contenido por un esqueleto de carga. */
  isLoading?: boolean;
  /** Líneas del esqueleto mientras carga. */
  loadingLines?: number;
  /** Sustituye el contenido cuando no hay datos que mostrar. */
  emptyState?: React.ReactNode;
  /** Fuerza el estado vacío. Si se omite, se deduce de `children`. */
  isEmpty?: boolean;
  children?: React.ReactNode;
}

/**
 * Tarjeta de sección con encabezado, acciones y estados de carga y vacío.
 *
 * Recoge el andamiaje que se repite en cada panel de un admin —título a la
 * izquierda, acciones a la derecha, esqueleto mientras carga— para que las
 * pantallas solo aporten el contenido.
 */
export const CardShell = React.forwardRef<HTMLDivElement, CardShellProps>(
  (
    {
      className,
      title,
      description,
      actions,
      footer,
      isLoading = false,
      loadingLines = 3,
      emptyState,
      isEmpty,
      children,
      ...props
    },
    ref,
  ) => {
    const hasHeader = Boolean(title || description || actions);
    // Sin `isEmpty` explícito se deduce del contenido, para no obligar a la
    // pantalla a llevar la cuenta de si su lista quedó vacía.
    const empty =
      isEmpty ?? (!isLoading && React.Children.count(children) === 0);

    return (
      <Card
        ref={ref}
        className={cn('card-shell gap-4', className)}
        data-loading={isLoading || undefined}
        data-empty={empty || undefined}
        {...props}
      >
        {hasHeader ? (
          <Card.Header className="flex-row items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              {title ? <Card.Title>{title}</Card.Title> : null}
              {description ? (
                <Card.Description>{description}</Card.Description>
              ) : null}
            </div>
            {actions ? (
              <div className="card-shell__actions flex shrink-0 items-center gap-1">
                {actions}
              </div>
            ) : null}
          </Card.Header>
        ) : null}

        <Card.Content>
          {isLoading ? (
            <div
              role="status"
              aria-live="polite"
              aria-label="Cargando"
              className="flex flex-col gap-2"
            >
              {Array.from({ length: loadingLines }, (_, i) => (
                <Skeleton
                  key={i}
                  className="h-4"
                  // La última línea más corta imita el final de un párrafo real.
                  style={{ width: i === loadingLines - 1 ? '60%' : '100%' }}
                />
              ))}
            </div>
          ) : empty && emptyState ? (
            <div className="card-shell__empty py-6 text-center text-sm text-muted-foreground">
              {emptyState}
            </div>
          ) : (
            children
          )}
        </Card.Content>

        {footer ? <Card.Footer className="gap-2">{footer}</Card.Footer> : null}
      </Card>
    );
  },
);
CardShell.displayName = 'CardShell';
