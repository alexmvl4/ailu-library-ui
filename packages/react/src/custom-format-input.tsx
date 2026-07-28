import * as React from 'react';
import { cn } from './cn';

export interface CustomFormatInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'value' | 'defaultValue' | 'onChange'
  > {
  /** Valor crudo, sin formato. */
  value?: string;
  defaultValue?: string;
  /** Recibe el valor crudo, no el formateado. */
  onValueChange?: (raw: string, formatted: string) => void;
  /** Convierte el valor crudo en su representación visible. */
  format: (raw: string) => string;
  /** Extrae el valor crudo de lo que el usuario teclea. Por defecto, tal cual. */
  parse?: (input: string) => string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  isInvalid?: boolean;
  isRequired?: boolean;
  /** Nombre del campo. El input oculto envía el valor **crudo**. */
  name?: string;
  wrapperClassName?: string;
}

export const fieldClass =
  'flex h-10 w-full rounded-2xl border bg-card px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50';

/**
 * Campo cuyo valor se muestra formateado pero se emite crudo.
 *
 * Es la base de `NumericInput` y `PatternInput`. El formulario recibe siempre
 * el valor sin adornos: enviar "1.234,50 €" al servidor obligaría a limpiarlo
 * en cada consumidor.
 */
export const CustomFormatInput = React.forwardRef<
  HTMLInputElement,
  CustomFormatInputProps
>(
  (
    {
      className,
      wrapperClassName,
      value,
      defaultValue,
      onValueChange,
      format,
      parse = (input) => input,
      label,
      description,
      errorMessage,
      isInvalid,
      isRequired,
      name,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue ?? '');
    const raw = isControlled ? value : internal;
    const [isFocused, setFocused] = React.useState(false);
    const inputId = React.useId();
    const descId = `${inputId}-desc`;

    // Con el foco puesto se muestra el valor crudo: reformatear mientras se
    // escribe desplaza el cursor y hace imposible corregir en medio del texto.
    const display = isFocused ? raw : format(raw);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const next = parse(event.target.value);
      if (!isControlled) setInternal(next);
      onValueChange?.(next, format(next));
    };

    return (
      <div className={cn('custom-format-input flex w-full flex-col gap-1', wrapperClassName)}>
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
            {isRequired ? <span className="ml-0.5 text-destructive">*</span> : null}
          </label>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          value={display}
          onChange={handleChange}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          required={isRequired}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={description || (isInvalid && errorMessage) ? descId : undefined}
          className={cn(
            fieldClass,
            isInvalid ? 'border-destructive' : 'border-border',
            className,
          )}
          {...props}
        />

        {name ? <input type="hidden" name={name} value={raw} /> : null}

        {description && !(isInvalid && errorMessage) ? (
          <p id={descId} className="text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
        {isInvalid && errorMessage ? (
          <p id={descId} className="text-xs text-destructive">
            {errorMessage}
          </p>
        ) : null}
      </div>
    );
  },
);
CustomFormatInput.displayName = 'CustomFormatInput';
