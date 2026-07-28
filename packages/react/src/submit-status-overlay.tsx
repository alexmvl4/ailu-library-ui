import * as React from 'react';
import { Spinner } from './spinner';
import { StatusIcon } from './status-icon';
import { cn } from './cn';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface SubmitStatusOverlayProps
  extends React.HTMLAttributes<HTMLDivElement> {
  status: SubmitStatus;
  submittingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
  /** Milisegundos que permanece el estado final antes de avisar. `0` lo deja fijo. */
  autoHideDelay?: number;
  /** Se dispara cuando el estado final termina de mostrarse. */
  onDone?: () => void;
  /** Cubre toda la pantalla en vez del contenedor con posición relativa. */
  isFullScreen?: boolean;
}

/**
 * Velo de progreso sobre un formulario durante el envío.
 *
 * Bloquea la interacción mientras se envía —evitando el doble submit— y luego
 * muestra brevemente el resultado sin sacar al usuario del formulario.
 */
export const SubmitStatusOverlay = React.forwardRef<
  HTMLDivElement,
  SubmitStatusOverlayProps
>(
  (
    {
      className,
      status,
      submittingLabel = 'Guardando…',
      successLabel = 'Guardado',
      errorLabel = 'No se pudo guardar',
      autoHideDelay = 1600,
      onDone,
      isFullScreen = false,
      ...props
    },
    ref,
  ) => {
    React.useEffect(() => {
      if (!autoHideDelay) return;
      if (status !== 'success' && status !== 'error') return;
      const id = setTimeout(() => onDone?.(), autoHideDelay);
      return () => clearTimeout(id);
    }, [status, autoHideDelay, onDone]);

    if (status === 'idle') return null;

    const content =
      status === 'submitting' ? (
        <>
          <Spinner size="lg" />
          <span className="text-sm text-foreground">{submittingLabel}</span>
        </>
      ) : status === 'success' ? (
        <>
          <StatusIcon status="success" variant="solid" size="lg" />
          <span className="text-sm text-foreground">{successLabel}</span>
        </>
      ) : (
        <>
          <StatusIcon status="danger" variant="solid" size="lg" />
          <span className="text-sm text-foreground">{errorLabel}</span>
        </>
      );

    return (
      <div
        ref={ref}
        // `alert` para el fallo y `status` para el resto: el error merece
        // interrumpir al lector de pantalla; el progreso, no.
        role={status === 'error' ? 'alert' : 'status'}
        aria-live={status === 'error' ? 'assertive' : 'polite'}
        aria-busy={status === 'submitting' || undefined}
        data-status={status}
        className={cn(
          'submit-status-overlay z-40 flex flex-col items-center justify-center gap-3',
          'bg-[color-mix(in_srgb,var(--card)_85%,transparent)] backdrop-blur-sm',
          isFullScreen ? 'fixed inset-0' : 'absolute inset-0 rounded-[inherit]',
          className,
        )}
        {...props}
      >
        {content}
      </div>
    );
  },
);
SubmitStatusOverlay.displayName = 'SubmitStatusOverlay';
