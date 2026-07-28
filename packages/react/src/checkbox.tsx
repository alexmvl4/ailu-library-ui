import * as React from 'react';
import { cn } from './cn';
import type { DataAttributes } from './data-attrs';

export type CheckboxVariant = 'primary' | 'secondary';

/** Estado del campo, expuesto en los render props del Checkbox. */
export interface CheckboxFieldRenderProps {
  isSelected: boolean;
  isIndeterminate: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
}

/** Estado de interacción, expuesto en Content / Control / Indicator. */
export interface CheckboxButtonRenderProps extends CheckboxFieldRenderProps {
  isHovered: boolean;
  isPressed: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
}

interface CheckboxContextValue extends CheckboxButtonRenderProps {
  variant: CheckboxVariant;
  inputId: string;
}

const CheckboxContext = React.createContext<CheckboxContextValue | null>(null);

/**
 * Resuelve children que pueden ser un nodo, una función de render o una mezcla
 * de ambos dentro de un array (p. ej. Control + función de etiqueta).
 */
function renderChildren<S>(children: unknown, state: S): React.ReactNode {
  if (typeof children === 'function') {
    return (children as (state: S) => React.ReactNode)(state);
  }
  if (Array.isArray(children)) {
    return children.map((child, index) =>
      typeof child === 'function' ? (
        <React.Fragment key={index}>
          {(child as (state: S) => React.ReactNode)(state)}
        </React.Fragment>
      ) : (
        child
      ),
    );
  }
  return children as React.ReactNode;
}

function useCheckboxContext(part: string) {
  const ctx = React.useContext(CheckboxContext);
  if (!ctx) {
    throw new Error(`${part} debe usarse dentro de <Checkbox>.`);
  }
  return ctx;
}

export interface CheckboxProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'children' | 'onChange' | 'value' | 'defaultChecked' | 'checked'
  > {
  /** Estado marcado (controlado). */
  isSelected?: boolean;
  /** Estado marcado inicial (no controlado). */
  defaultSelected?: boolean;
  /** Estado indeterminado (ni marcado ni desmarcado). */
  isIndeterminate?: boolean;
  /** Deshabilita el control. */
  isDisabled?: boolean;
  /** Marca el control como inválido. */
  isInvalid?: boolean;
  /** Sólo lectura: no cambia al interactuar. */
  isReadOnly?: boolean;
  /** Obligatorio para enviar el formulario. */
  isRequired?: boolean;
  /** Estilo visual: `secondary` es de menor énfasis, para superficies. */
  variant?: CheckboxVariant;
  /** Valor enviado en formularios. */
  value?: string;
  /** Texto de ayuda bajo la etiqueta. */
  description?: React.ReactNode;
  /** Mensaje de validación (se muestra si isInvalid). */
  errorMessage?: React.ReactNode;
  /** Validación personalizada; devuelve el mensaje de error o null. */
  validate?: (isSelected: boolean) => string | null | undefined | true;
  /** Se llama al cambiar el estado. */
  onChange?: (
    isSelected: boolean,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  /** Etiqueta simple (alternativa a componer con children). */
  label?: React.ReactNode;
  /** Alias retrocompatible de `isSelected`. */
  checked?: boolean;
  /** Alias retrocompatible de `defaultSelected`. */
  defaultChecked?: boolean;
  children?:
    | React.ReactNode
    | ((state: CheckboxFieldRenderProps) => React.ReactNode);
  /** Sustituye el elemento DOM del campo. */
  render?: (
    props: React.HTMLAttributes<HTMLDivElement> & DataAttributes,
    state: CheckboxFieldRenderProps,
  ) => React.ReactNode;
}

const CheckboxRoot = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      isSelected,
      defaultSelected,
      checked,
      defaultChecked,
      isIndeterminate = false,
      isDisabled,
      disabled,
      isInvalid = false,
      isReadOnly = false,
      isRequired,
      required,
      variant = 'primary',
      description,
      errorMessage,
      validate,
      onChange,
      label,
      children,
      render,
      id,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;

    const controlledSelected = isSelected ?? checked;
    const [uncontrolled, setUncontrolled] = React.useState(
      defaultSelected ?? defaultChecked ?? false,
    );
    const selected = controlledSelected ?? uncontrolled;

    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocused, setFocused] = React.useState(false);
    const [isFocusVisible, setFocusVisible] = React.useState(false);

    const resolvedDisabled = isDisabled ?? disabled ?? false;
    const resolvedRequired = isRequired ?? required ?? false;
    const validationError = validate?.(selected);
    const invalid =
      isInvalid ||
      (typeof validationError === 'string' && validationError.length > 0);

    const field: CheckboxFieldRenderProps = {
      isSelected: selected,
      isIndeterminate,
      isDisabled: resolvedDisabled,
      isReadOnly,
      isInvalid: invalid,
      isRequired: resolvedRequired,
    };

    const context: CheckboxContextValue = {
      ...field,
      isHovered,
      isPressed,
      isFocused,
      isFocusVisible,
      variant,
      inputId,
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (isReadOnly) {
        event.preventDefault();
        return;
      }
      const next = event.target.checked;
      if (controlledSelected === undefined) setUncontrolled(next);
      onChange?.(next, event);
    };

    const hiddenInput = (
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className="sr-only"
        checked={selected}
        disabled={resolvedDisabled}
        required={resolvedRequired}
        readOnly={isReadOnly}
        aria-checked={isIndeterminate ? 'mixed' : selected}
        aria-invalid={invalid || undefined}
        aria-describedby={
          description || (invalid && errorMessage)
            ? `${inputId}-description`
            : undefined
        }
        onChange={handleChange}
        onFocus={(event) => {
          setFocused(true);
          setFocusVisible(event.currentTarget.matches(':focus-visible'));
        }}
        onBlur={() => {
          setFocused(false);
          setFocusVisible(false);
          setPressed(false);
        }}
        {...props}
      />
    );

    const resolvedChildren =
      typeof children === 'function' ? children(field) : children;

    // Si no se compone con Checkbox.Content, se arma la anatomía por defecto.
    const composed = React.Children.toArray(resolvedChildren).some(
      (child) => React.isValidElement(child) && child.type === CheckboxContent,
    );

    const body = composed ? (
      resolvedChildren
    ) : (
      <CheckboxContent>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        {resolvedChildren ?? label}
      </CheckboxContent>
    );

    const helpText = invalid && errorMessage ? errorMessage : description;

    const fieldProps: React.HTMLAttributes<HTMLDivElement> & DataAttributes = {
      'data-selected': selected || undefined,
      'data-indeterminate': isIndeterminate || undefined,
      'data-invalid': invalid || undefined,
      'data-disabled': resolvedDisabled || undefined,
      'data-readonly': isReadOnly || undefined,
      'data-hovered': isHovered || undefined,
      'data-pressed': isPressed || undefined,
      'data-focus-visible': isFocusVisible || undefined,
      className: cn(
        'checkbox flex flex-col items-start gap-1 outline-none',
        variant === 'secondary' ? 'checkbox--secondary' : 'checkbox--primary',
        resolvedDisabled && 'checkbox--disabled opacity-50',
        className,
      ),
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => {
        setHovered(false);
        setPressed(false);
      },
      onPointerDown: () => !resolvedDisabled && setPressed(true),
      onPointerUp: () => setPressed(false),
      onKeyDown: (event) => {
        if (event.key === ' ') setPressed(true);
      },
      onKeyUp: (event) => {
        if (event.key === ' ') setPressed(false);
      },
      children: (
        <>
          {hiddenInput}
          {body}
          {helpText ? (
            <span
              id={`${inputId}-description`}
              data-slot={invalid && errorMessage ? 'field-error' : 'description'}
              className={cn(
                'w-full min-w-0 ps-7 text-xs select-none',
                invalid && errorMessage
                  ? 'text-destructive'
                  : 'text-muted-foreground',
              )}
            >
              {helpText}
            </span>
          ) : null}
        </>
      ),
    };

    return (
      <CheckboxContext.Provider value={context}>
        {render ? render(fieldProps, field) : <div {...fieldProps} />}
      </CheckboxContext.Provider>
    );
  },
);
CheckboxRoot.displayName = 'Checkbox';

export interface CheckboxContentProps
  extends Omit<
    React.LabelHTMLAttributes<HTMLLabelElement>,
    'className' | 'children'
  > {
  className?:
    | string
    | ((state: CheckboxButtonRenderProps) => string);
  children?:
    | React.ReactNode
    | ((state: CheckboxButtonRenderProps) => React.ReactNode);
}

/** Etiqueta pulsable que envuelve el control y el texto. */
const CheckboxContent = React.forwardRef<
  HTMLLabelElement,
  CheckboxContentProps
>(({ className, children, ...props }, ref) => {
  const ctx = useCheckboxContext('Checkbox.Content');
  return (
    <label
      ref={ref}
      htmlFor={ctx.inputId}
      data-slot="checkbox-content"
      data-hovered={ctx.isHovered || undefined}
      data-pressed={ctx.isPressed || undefined}
      data-focus-visible={ctx.isFocusVisible || undefined}
      className={cn(
        'checkbox__content relative inline-flex items-center gap-3 text-sm font-medium text-foreground outline-none select-none',
        ctx.isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
        typeof className === 'function' ? className(ctx) : className,
      )}
      {...props}
    >
      {renderChildren(children, ctx)}
    </label>
  );
});
CheckboxContent.displayName = 'Checkbox.Content';

export interface CheckboxControlProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'className' | 'children'> {
  className?: string | ((state: CheckboxButtonRenderProps) => string);
  children?:
    | React.ReactNode
    | ((state: CheckboxButtonRenderProps) => React.ReactNode);
}

/**
 * Caja cuadrada del control. El relleno de color se anima con un
 * pseudo-elemento que escala de 0.7 a 1 al seleccionarse.
 */
const CheckboxControl = React.forwardRef<HTMLSpanElement, CheckboxControlProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useCheckboxContext('Checkbox.Control');
    const active = ctx.isSelected || ctx.isIndeterminate;
    // Al presionar, la caja se llena por completo del color aunque no esté marcada.
    const filled = active || ctx.isPressed;
    const fill = ctx.isInvalid ? 'var(--destructive)' : 'var(--primary)';
    const fillPressed = ctx.isInvalid
      ? 'color-mix(in srgb, var(--destructive) 85%, #000)'
      : 'var(--ecme-primary-deep, var(--primary))';

    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-selected={ctx.isSelected || undefined}
        data-indeterminate={ctx.isIndeterminate || undefined}
        data-invalid={ctx.isInvalid || undefined}
        data-hovered={ctx.isHovered || undefined}
        data-pressed={ctx.isPressed || undefined}
        style={
          {
            '--checkbox-fill':
              ctx.isHovered || ctx.isPressed ? fillPressed : fill,
            '--checkbox-scale': filled ? '1' : '0.7',
            '--checkbox-opacity': filled ? '1' : '0',
          } as React.CSSProperties
        }
        className={cn(
          'checkbox__control relative inline-flex size-[18px] shrink-0 items-center justify-center overflow-hidden rounded-md border outline-none',
          '[transition:background-color_200ms_ease-out,border-color_200ms_ease-out,transform_100ms_ease-out] motion-reduce:transition-none',
          // Relleno animado.
          "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:origin-center before:rounded-md before:content-[''] before:bg-[var(--checkbox-fill)]",
          'before:scale-[var(--checkbox-scale)] before:opacity-[var(--checkbox-opacity)]',
          'before:[transition:scale_100ms_linear,opacity_200ms_linear,background-color_200ms_ease-out] motion-reduce:before:transition-none',
          filled ? 'border-transparent' : 'border-border',
          ctx.variant === 'secondary'
            ? 'bg-secondary shadow-none'
            : 'bg-card shadow-sm',
          !filled &&
            ctx.isHovered &&
            'border-[color-mix(in_srgb,var(--foreground)_28%,var(--border))]',
          !filled && ctx.isInvalid && 'border-destructive',
          ctx.isFocusVisible &&
            'ring-2 ring-[color-mix(in_srgb,var(--primary)_35%,transparent)] ring-offset-2 ring-offset-background',
          typeof className === 'function' ? className(ctx) : className,
        )}
        {...props}
      >
        {renderChildren(children, ctx)}
      </span>
    );
  },
);
CheckboxControl.displayName = 'Checkbox.Control';

export interface CheckboxIndicatorProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'className' | 'children'> {
  className?: string | ((state: CheckboxButtonRenderProps) => string);
  /** Indicador personalizado; por defecto palomita / guion. */
  children?:
    | React.ReactNode
    | ((state: CheckboxButtonRenderProps) => React.ReactNode);
}

/** Palomita (o guion si es indeterminado). */
const CheckboxIndicator = React.forwardRef<
  HTMLSpanElement,
  CheckboxIndicatorProps
>(({ className, children, ...props }, ref) => {
  const ctx = useCheckboxContext('Checkbox.Indicator');
  const fg = ctx.isInvalid
    ? 'text-destructive-foreground'
    : 'text-on-primary';

  const content =
    typeof children === 'function'
      ? children(ctx)
      : (children ??
        (ctx.isIndeterminate ? (
          <svg
            data-slot="checkbox-default-indicator--indeterminate"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="size-3"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
          </svg>
        ) : (
          <svg
            data-slot="checkbox-default-indicator--checkmark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-2.5"
            aria-hidden="true"
          >
            {/* El trazo se dibuja variando stroke-dashoffset al seleccionar. */}
            <path
              d="m5 12 5 5L20 6"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={ctx.isSelected ? 0 : 1}
              style={{
                transition: ctx.isSelected
                  ? 'stroke-dashoffset 150ms linear 15ms'
                  : 'stroke-dashoffset 150ms linear',
              }}
            />
          </svg>
        )));

  return (
    <span
      ref={ref}
      data-slot="checkbox-indicator"
      className={cn(
        'checkbox__indicator relative z-10 flex size-3 items-center justify-center',
        fg,
        typeof className === 'function' ? className(ctx) : className,
      )}
      {...props}
    >
      {content}
    </span>
  );
});
CheckboxIndicator.displayName = 'Checkbox.Indicator';

type CheckboxComponent = typeof CheckboxRoot & {
  Root: typeof CheckboxRoot;
  Content: typeof CheckboxContent;
  Control: typeof CheckboxControl;
  Indicator: typeof CheckboxIndicator;
};

export const Checkbox = Object.assign(CheckboxRoot, {
  Root: CheckboxRoot,
  Content: CheckboxContent,
  Control: CheckboxControl,
  Indicator: CheckboxIndicator,
}) as CheckboxComponent;

export { CheckboxContent, CheckboxControl, CheckboxIndicator };
