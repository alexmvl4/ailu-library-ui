import * as React from 'react';
import { cn } from './cn';

/** Errores de validación del servidor, indexados por `name` del campo. */
export type ValidationErrors = Record<string, string | string[]>;

export type ValidationBehavior = 'native' | 'aria';

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /**
   * `native` bloquea el envío con la validación del navegador; `aria` no lo
   * bloquea y deja los mensajes en manos de los campos.
   */
  validationBehavior?: ValidationBehavior;
  /** Errores de servidor. Se limpian al editar el campo correspondiente. */
  validationErrors?: ValidationErrors;
}

interface FormContextValue {
  errors: ValidationErrors;
  validationBehavior: ValidationBehavior;
  clearError: (name: string) => void;
}

const FormContext = React.createContext<FormContextValue>({
  errors: {},
  validationBehavior: 'native',
  clearError: () => {},
});

/** Acceso a los errores de servidor desde un campo por su `name`. */
export function useFormError(name?: string) {
  const { errors, clearError } = React.useContext(FormContext);
  const raw = name ? errors[name] : undefined;
  const message = Array.isArray(raw) ? raw.join(' ') : raw;
  return {
    error: message,
    clear: () => name && clearError(name),
  };
}

/**
 * Contenedor de formulario con validación y foco al primer campo inválido.
 */
export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  (
    {
      className,
      validationBehavior = 'native',
      validationErrors,
      onInvalid,
      onSubmit,
      onChange,
      noValidate,
      children,
      ...props
    },
    ref,
  ) => {
    // Copia local para poder limpiar un error de servidor en cuanto el usuario
    // edita ese campo, sin exigir al consumidor que gestione el estado.
    const [serverErrors, setServerErrors] = React.useState<ValidationErrors>(
      validationErrors ?? {},
    );
    React.useEffect(() => {
      setServerErrors(validationErrors ?? {});
    }, [validationErrors]);

    const clearError = React.useCallback((name: string) => {
      setServerErrors((prev) => {
        if (!(name in prev)) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }, []);

    return (
      <FormContext.Provider
        value={{ errors: serverErrors, validationBehavior, clearError }}
      >
        <form
          ref={ref}
          // Con `aria` la validación nativa no debe bloquear el envío: los
          // mensajes los muestran los propios campos en tiempo real.
          noValidate={noValidate ?? validationBehavior === 'aria'}
          onChange={(e) => {
            const target = e.target as HTMLInputElement;
            if (target?.name) clearError(target.name);
            onChange?.(e);
          }}
          onInvalid={(e) => {
            onInvalid?.(e);
            // Por defecto se enfoca el primer campo inválido; el consumidor
            // puede cancelarlo con preventDefault().
            if (!e.defaultPrevented) {
              (e.target as HTMLElement | null)?.focus?.();
            }
          }}
          onSubmit={onSubmit}
          className={cn('form flex flex-col gap-4', className)}
          {...props}
        >
          {children}
        </form>
      </FormContext.Provider>
    );
  },
);
Form.displayName = 'Form';

export interface FieldErrorProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  /** `name` del campo cuyo error de servidor se muestra. */
  name?: string;
}

/** Mensaje de error de un campo. No renderiza nada si no hay error. */
export const FieldError = React.forwardRef<HTMLParagraphElement, FieldErrorProps>(
  ({ className, name, children, ...props }, ref) => {
    const { error } = useFormError(name);
    const content = children ?? error;
    if (!content) return null;
    return (
      <p
        ref={ref}
        role="alert"
        className={cn('form__error text-xs text-destructive', className)}
        {...props}
      >
        {content}
      </p>
    );
  },
);
FieldError.displayName = 'FieldError';

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & { isRequired?: boolean }
>(({ className, isRequired, children, ...props }, ref) => (
  <label
    ref={ref}
    className={cn('form__label text-sm font-medium text-foreground', className)}
    {...props}
  >
    {children}
    {isRequired ? <span className="ml-0.5 text-destructive">*</span> : null}
  </label>
));
Label.displayName = 'Label';

export const Description = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('form__description text-xs text-muted-foreground', className)}
    {...props}
  />
));
Description.displayName = 'Description';
