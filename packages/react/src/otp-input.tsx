import * as React from 'react';
import { cn } from './cn';

export interface OtpInputProps {
  /** Número de casillas. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Se dispara cuando se rellenan todas las casillas. */
  onComplete?: (value: string) => void;
  /** Solo dígitos, o dígitos y letras. */
  type?: 'numeric' | 'alphanumeric';
  /** Oculta los caracteres, como una contraseña. */
  isMasked?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  /** Inserta un separador visual a mitad del código. */
  withSeparator?: boolean;
  name?: string;
  className?: string;
  'aria-label'?: string;
}

/**
 * Campo de código de un solo uso, con una casilla por carácter.
 *
 * Pegar el código completo rellena todas las casillas de golpe: es como llega
 * el código desde el SMS o el correo, y obligar a teclearlo carácter a carácter
 * sería el fallo más común de este patrón.
 */
export function OtpInput({
  length = 6,
  value,
  defaultValue,
  onValueChange,
  onComplete,
  type = 'numeric',
  isMasked = false,
  isDisabled = false,
  isInvalid = false,
  label,
  description,
  errorMessage,
  withSeparator = false,
  name,
  className,
  ...props
}: OtpInputProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? '');
  const current = (isControlled ? value : internal).slice(0, length);
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const baseId = React.useId();
  const descId = `${baseId}-desc`;

  const allowed = type === 'numeric' ? /^\d$/ : /^[a-zA-Z0-9]$/;

  const emit = (next: string) => {
    const trimmed = next.slice(0, length);
    if (!isControlled) setInternal(trimmed);
    onValueChange?.(trimmed);
    if (trimmed.length === length) onComplete?.(trimmed);
  };

  const setCharAt = (index: number, char: string) => {
    const chars = current.padEnd(length, ' ').split('');
    chars[index] = char;
    return chars.join('').trimEnd();
  };

  const handleChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const char = e.target.value.slice(-1);
    if (!char) return;
    if (!allowed.test(char)) return;
    emit(setCharAt(index, type === 'numeric' ? char : char.toUpperCase()));
    refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (current[index]) {
        emit(setCharAt(index, ' ').trimEnd());
      } else {
        // Con la casilla ya vacía, Backspace retrocede y borra la anterior:
        // es el comportamiento que espera quien corrige un dígito.
        refs.current[index - 1]?.focus();
        emit(setCharAt(index - 1, ' ').trimEnd());
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData('text')
      .split('')
      .filter((c) => allowed.test(c))
      .join('')
      .slice(0, length);
    if (!pasted) return;
    emit(type === 'numeric' ? pasted : pasted.toUpperCase());
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div className={cn('otp-input flex flex-col gap-1', className)}>
      {label ? (
        <span className="text-sm font-medium text-foreground">{label}</span>
      ) : null}

      <div
        role="group"
        aria-label={props['aria-label'] ?? (typeof label === 'string' ? label : 'Código de verificación')}
        aria-describedby={description || (isInvalid && errorMessage) ? descId : undefined}
        className="flex items-center gap-2"
      >
        {Array.from({ length }, (_, i) => (
          <React.Fragment key={i}>
            {withSeparator && i === Math.floor(length / 2) ? (
              <span aria-hidden="true" className="text-muted-foreground">
                –
              </span>
            ) : null}
            <input
              ref={(node) => {
                refs.current[i] = node;
              }}
              type={isMasked ? 'password' : 'text'}
              inputMode={type === 'numeric' ? 'numeric' : 'text'}
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              disabled={isDisabled}
              aria-label={`Carácter ${i + 1} de ${length}`}
              aria-invalid={isInvalid || undefined}
              value={current[i]?.trim() ?? ''}
              onChange={handleChange(i)}
              onKeyDown={handleKeyDown(i)}
              onPaste={handlePaste}
              onFocus={(e) => e.target.select()}
              className={cn(
                'otp-input__slot size-11 rounded-xl border bg-card text-center text-lg font-medium text-foreground transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                'disabled:cursor-not-allowed disabled:opacity-50',
                isInvalid ? 'border-destructive' : 'border-border',
              )}
            />
          </React.Fragment>
        ))}
      </div>

      {name ? <input type="hidden" name={name} value={current} /> : null}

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
}
