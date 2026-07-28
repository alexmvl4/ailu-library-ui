import * as React from 'react';
import { cn } from './cn';
import { fieldClass } from './custom-format-input';
import { Spinner } from './spinner';

export interface DebounceInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue'> {
  value?: string;
  defaultValue?: string;
  /** Se dispara tras el retardo, no en cada pulsación. */
  onDebouncedChange?: (value: string) => void;
  /** Se dispara en cada pulsación, sin retardo. */
  onValueChange?: (value: string) => void;
  /** Milisegundos de espera. */
  delay?: number;
  /** Emite en cuanto se pulsa Enter, sin esperar el retardo. */
  flushOnEnter?: boolean;
  /** Muestra un spinner mientras hay un cambio pendiente de emitir. */
  showPendingIndicator?: boolean;
  startContent?: React.ReactNode;
  isInvalid?: boolean;
  wrapperClassName?: string;
}

/**
 * Campo que retrasa la notificación de sus cambios.
 *
 * Pensado para buscadores: sin retardo, cada tecla lanzaría una petición y las
 * respuestas podrían llegar desordenadas.
 */
export const DebounceInput = React.forwardRef<HTMLInputElement, DebounceInputProps>(
  (
    {
      className,
      wrapperClassName,
      value,
      defaultValue,
      onDebouncedChange,
      onValueChange,
      delay = 300,
      flushOnEnter = true,
      showPendingIndicator = false,
      startContent,
      isInvalid,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue ?? '');
    const current = isControlled ? value : internal;
    const [pending, setPending] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout>>();
    // El handler vive en una ref para que el timer siempre llame a la última
    // versión sin tener que reiniciarse en cada render.
    const handler = React.useRef(onDebouncedChange);
    handler.current = onDebouncedChange;

    React.useEffect(() => () => clearTimeout(timer.current), []);

    const schedule = (next: string) => {
      clearTimeout(timer.current);
      setPending(true);
      timer.current = setTimeout(() => {
        setPending(false);
        handler.current?.(next);
      }, delay);
    };

    const flush = () => {
      clearTimeout(timer.current);
      if (!pending) return;
      setPending(false);
      handler.current?.(current);
    };

    return (
      <div className={cn('debounce-input relative w-full', wrapperClassName)}>
        {startContent ? (
          <span className="pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 items-center text-muted-foreground">
            {startContent}
          </span>
        ) : null}

        <input
          ref={ref}
          value={current}
          onChange={(e) => {
            const next = e.target.value;
            if (!isControlled) setInternal(next);
            onValueChange?.(next);
            schedule(next);
          }}
          onKeyDown={(e) => {
            if (flushOnEnter && e.key === 'Enter') flush();
            props.onKeyDown?.(e);
          }}
          onBlur={(e) => {
            // Al salir del campo se emite lo pendiente: esperar el retardo con
            // el foco ya fuera retrasaría el resultado sin motivo.
            flush();
            props.onBlur?.(e);
          }}
          aria-invalid={isInvalid || undefined}
          className={cn(
            fieldClass,
            isInvalid ? 'border-destructive' : 'border-border',
            startContent && 'pl-9',
            showPendingIndicator && 'pr-9',
            className,
          )}
          {...props}
        />

        {showPendingIndicator && pending ? (
          <span className="absolute top-1/2 right-3 -translate-y-1/2">
            <Spinner size="sm" color="current" />
          </span>
        ) : null}
      </div>
    );
  },
);
DebounceInput.displayName = 'DebounceInput';

/**
 * Alias con la grafía de la plantilla Ecme, que trae esa errata en el nombre.
 * Se mantiene para que el código existente siga importando igual.
 */
export const DebouceInput = DebounceInput;
