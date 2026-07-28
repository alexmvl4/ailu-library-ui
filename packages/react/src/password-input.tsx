import * as React from 'react';
import { cn } from './cn';
import { fieldClass } from './custom-format-input';

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  isInvalid?: boolean;
  isRequired?: boolean;
  /** Oculta el botón de mostrar/ocultar. */
  hideToggle?: boolean;
  /** Muestra una barra con la fortaleza estimada. */
  showStrength?: boolean;
  wrapperClassName?: string;
}

const EyeIcon = ({ off }: { off: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {off ? (
      <>
        <path d="M10.7 6.2A9 9 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-2.4 2.9M6.6 6.6A15 15 0 0 0 3 12s4 6 9 6a9 9 0 0 0 3.6-.8" />
        <path d="m2 2 20 20" />
      </>
    ) : (
      <>
        <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

/** Puntuación de 0 a 4 según longitud y variedad de caracteres. */
export function passwordStrength(value: string): number {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value) && /[^\w\s]/.test(value)) score++;
  return Math.min(score, 4);
}

const strengthLabels = ['Muy débil', 'Débil', 'Aceptable', 'Buena', 'Fuerte'];
const strengthColors = [
  'bg-destructive',
  'bg-destructive',
  'bg-warning',
  'bg-success',
  'bg-success',
];

/** Campo de contraseña con alternador de visibilidad y medidor opcional. */
export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      description,
      errorMessage,
      isInvalid,
      isRequired,
      hideToggle = false,
      showStrength = false,
      value,
      defaultValue,
      onChange,
      disabled,
      ...props
    },
    ref,
  ) => {
    const [visible, setVisible] = React.useState(false);
    const [internal, setInternal] = React.useState(String(defaultValue ?? ''));
    const current = value !== undefined ? String(value) : internal;
    const inputId = React.useId();
    const descId = `${inputId}-desc`;
    const score = passwordStrength(current);

    return (
      <div className={cn('password-input flex w-full flex-col gap-1', wrapperClassName)}>
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
            {isRequired ? <span className="ml-0.5 text-destructive">*</span> : null}
          </label>
        ) : null}

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={visible ? 'text' : 'password'}
            value={value}
            defaultValue={value === undefined ? defaultValue : undefined}
            onChange={(e) => {
              if (value === undefined) setInternal(e.target.value);
              onChange?.(e);
            }}
            required={isRequired}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            aria-describedby={description || (isInvalid && errorMessage) ? descId : undefined}
            className={cn(
              fieldClass,
              isInvalid ? 'border-destructive' : 'border-border',
              !hideToggle && 'pr-10',
              className,
            )}
            {...props}
          />

          {hideToggle ? null : (
            <button
              type="button"
              // `tabIndex={-1}`: el alternador es una ayuda visual y no debe
              // interponerse entre el campo y el botón de enviar al tabular.
              tabIndex={-1}
              disabled={disabled}
              aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              aria-pressed={visible}
              onClick={() => setVisible((v) => !v)}
              className="absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none"
            >
              <EyeIcon off={visible} />
            </button>
          )}
        </div>

        {showStrength ? (
          <div className="flex items-center gap-2">
            <span className="flex h-1 flex-1 gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn(
                    'h-full flex-1 rounded-full transition-colors',
                    i < score ? strengthColors[score] : 'bg-muted',
                  )}
                />
              ))}
            </span>
            <span aria-live="polite" className="w-20 text-right text-xs text-muted-foreground">
              {current ? strengthLabels[score] : ''}
            </span>
          </div>
        ) : null}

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
PasswordInput.displayName = 'PasswordInput';
