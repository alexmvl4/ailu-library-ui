import * as React from 'react';
import { cn } from './cn';
import type { DataAttributes } from './data-attrs';

export type RadioVariant = 'primary' | 'secondary';
export type RadioOrientation = 'vertical' | 'horizontal';

/** Estado del grupo, expuesto en sus render props. */
export interface RadioGroupRenderProps {
  value: string | null;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  orientation: RadioOrientation;
}

/** Estado de cada radio. */
export interface RadioFieldRenderProps {
  isSelected: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
}

/** Estado de interacción del radio (Content / Control / Indicator). */
export interface RadioButtonRenderProps extends RadioFieldRenderProps {
  isHovered: boolean;
  isPressed: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
}

interface RadioGroupContextValue {
  value: string | null;
  setValue: (value: string) => void;
  name?: string;
  variant: RadioVariant;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  orientation: RadioOrientation;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null,
);

interface RadioContextValue extends RadioButtonRenderProps {
  variant: RadioVariant;
  inputId: string;
}

const RadioContext = React.createContext<RadioContextValue | null>(null);

function useRadioContext(part: string) {
  const ctx = React.useContext(RadioContext);
  if (!ctx) throw new Error(`${part} debe usarse dentro de <Radio>.`);
  return ctx;
}

/** Resuelve children que pueden ser nodo, función o mezcla dentro de un array. */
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

/* ==========================================================================
   RadioGroup
   ========================================================================== */

export interface RadioGroupProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    'children' | 'onChange' | 'defaultValue'
  > {
  /** Valor seleccionado (controlado). */
  value?: string | null;
  /** Valor inicial (no controlado). */
  defaultValue?: string;
  /** Se llama al cambiar la selección. */
  onChange?: (value: string) => void;
  /** Deshabilita todo el grupo. */
  isDisabled?: boolean;
  /** Obligatorio para enviar el formulario. */
  isRequired?: boolean;
  /** Sólo lectura: no cambia al interactuar. */
  isReadOnly?: boolean;
  /** Marca el grupo como inválido. */
  isInvalid?: boolean;
  /** Estilo visual: `secondary` es de menor énfasis, para superficies. */
  variant?: RadioVariant;
  /** Nombre compartido por los inputs al enviar formularios. */
  name?: string;
  /** Disposición de las opciones. */
  orientation?: RadioOrientation;
  /** Etiqueta del grupo. */
  label?: React.ReactNode;
  /** Texto de ayuda bajo la etiqueta. */
  description?: React.ReactNode;
  /** Mensaje de validación (se muestra si isInvalid). */
  errorMessage?: React.ReactNode;
  children?:
    | React.ReactNode
    | ((state: RadioGroupRenderProps) => React.ReactNode);
  /** Sustituye el elemento DOM del grupo. */
  render?: (
    props: React.HTMLAttributes<HTMLDivElement> & DataAttributes,
    state: RadioGroupRenderProps,
  ) => React.ReactNode;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      className,
      value,
      defaultValue,
      onChange,
      isDisabled = false,
      isRequired = false,
      isReadOnly = false,
      isInvalid = false,
      variant = 'primary',
      name,
      orientation = 'vertical',
      label,
      description,
      errorMessage,
      children,
      render,
      ...props
    },
    ref,
  ) => {
    const autoName = React.useId();
    const [uncontrolled, setUncontrolled] = React.useState<string | null>(
      defaultValue ?? null,
    );
    const selected = value !== undefined ? value : uncontrolled;

    const setValue = (next: string) => {
      if (isReadOnly || isDisabled) return;
      if (value === undefined) setUncontrolled(next);
      onChange?.(next);
    };

    const state: RadioGroupRenderProps = {
      value: selected,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      orientation,
    };

    const groupProps: React.HTMLAttributes<HTMLDivElement> & DataAttributes = {
      role: 'radiogroup',
      'aria-orientation': orientation,
      'aria-required': isRequired || undefined,
      'aria-invalid': isInvalid || undefined,
      'aria-disabled': isDisabled || undefined,
      'data-orientation': orientation,
      'data-disabled': isDisabled || undefined,
      'data-invalid': isInvalid || undefined,
      className: cn(
        'radio-group flex',
        variant === 'secondary'
          ? 'radio-group--secondary'
          : 'radio-group--primary',
        orientation === 'horizontal'
          ? 'flex-row flex-wrap gap-4'
          : 'flex-col gap-3',
        isDisabled && 'opacity-50',
        className,
      ),
      ...props,
      children: renderChildren(children, state),
    };

    return (
      <RadioGroupContext.Provider
        value={{
          value: selected,
          setValue,
          name: name ?? autoName,
          variant,
          isDisabled,
          isReadOnly,
          isInvalid,
          isRequired,
          orientation,
        }}
      >
        <div className="flex flex-col gap-2">
          {label ? (
            <span
              data-slot="label"
              className="text-sm font-medium text-foreground select-none"
            >
              {label}
              {isRequired ? (
                <span className="ms-0.5 text-destructive">*</span>
              ) : null}
            </span>
          ) : null}
          {description && !(isInvalid && errorMessage) ? (
            <span
              data-slot="description"
              className="text-xs text-muted-foreground"
            >
              {description}
            </span>
          ) : null}

          {render ? (
            render(groupProps, state)
          ) : (
            <div ref={ref} {...groupProps} />
          )}

          {isInvalid && errorMessage ? (
            <span data-slot="field-error" className="text-xs text-destructive">
              {errorMessage}
            </span>
          ) : null}
        </div>
      </RadioGroupContext.Provider>
    );
  },
);
RadioGroup.displayName = 'RadioGroup';

/* ==========================================================================
   Radio
   ========================================================================== */

export interface RadioProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'children' | 'value' | 'onChange'
  > {
  /** Valor de la opción. */
  value?: string;
  /** Deshabilita esta opción. */
  isDisabled?: boolean;
  /** Texto de ayuda bajo la etiqueta. */
  description?: React.ReactNode;
  /** Mensaje de validación de esta opción. */
  errorMessage?: React.ReactNode;
  /** Etiqueta simple (alternativa a componer con children). */
  label?: React.ReactNode;
  children?:
    | React.ReactNode
    | ((state: RadioFieldRenderProps) => React.ReactNode);
  /** Sustituye el elemento DOM del campo. */
  render?: (
    props: React.HTMLAttributes<HTMLDivElement> & DataAttributes,
    state: RadioFieldRenderProps,
  ) => React.ReactNode;
}

const RadioRoot = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      className,
      value,
      isDisabled,
      disabled,
      description,
      errorMessage,
      label,
      children,
      render,
      id,
      name,
      defaultChecked,
      checked,
      ...props
    },
    ref,
  ) => {
    const group = React.useContext(RadioGroupContext);
    const autoId = React.useId();
    const inputId = id ?? autoId;

    // Sin RadioGroup el radio funciona como control nativo autónomo.
    const [standalone, setStandalone] = React.useState(defaultChecked ?? false);

    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocused, setFocused] = React.useState(false);
    const [isFocusVisible, setFocusVisible] = React.useState(false);

    const resolvedDisabled =
      isDisabled ?? disabled ?? group?.isDisabled ?? false;
    const isReadOnly = group?.isReadOnly ?? false;
    const isInvalid = group?.isInvalid ?? false;
    const isSelected = group
      ? value !== undefined && group.value === value
      : (checked ?? standalone);

    const field: RadioFieldRenderProps = {
      isSelected,
      isDisabled: resolvedDisabled,
      isReadOnly,
      isInvalid,
    };

    const context: RadioContextValue = {
      ...field,
      isHovered,
      isPressed,
      isFocused,
      isFocusVisible,
      variant: group?.variant ?? 'primary',
      inputId,
    };

    const handleChange = () => {
      if (resolvedDisabled || isReadOnly) return;
      if (group && value !== undefined) group.setValue(value);
      else setStandalone(true);
    };

    const resolvedChildren = renderChildren(children, field);
    const composed = React.Children.toArray(resolvedChildren).some(
      (child) => React.isValidElement(child) && child.type === RadioContent,
    );

    const body = composed ? (
      resolvedChildren
    ) : (
      <RadioContent>
        <RadioControl>
          <RadioIndicator />
        </RadioControl>
        {resolvedChildren ?? label}
      </RadioContent>
    );

    const helpText = isInvalid && errorMessage ? errorMessage : description;

    const fieldProps: React.HTMLAttributes<HTMLDivElement> & DataAttributes = {
      'data-slot': 'radio',
      'data-selected': isSelected || undefined,
      'data-disabled': resolvedDisabled || undefined,
      'data-invalid': isInvalid || undefined,
      'data-hovered': isHovered || undefined,
      'data-pressed': isPressed || undefined,
      className: cn(
        'radio flex flex-col items-start gap-1 outline-none',
        resolvedDisabled && 'radio--disabled opacity-50',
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
          <input
            ref={ref}
            id={inputId}
            type="radio"
            className="sr-only"
            name={name ?? group?.name}
            value={value}
            checked={isSelected}
            disabled={resolvedDisabled}
            required={group?.isRequired}
            aria-invalid={isInvalid || undefined}
            aria-describedby={helpText ? `${inputId}-description` : undefined}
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
          {body}
          {helpText ? (
            <span
              id={`${inputId}-description`}
              data-slot={
                isInvalid && errorMessage ? 'field-error' : 'description'
              }
              className={cn(
                'w-full min-w-0 ps-7 text-xs select-none',
                isInvalid && errorMessage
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
      <RadioContext.Provider value={context}>
        {render ? render(fieldProps, field) : <div {...fieldProps} />}
      </RadioContext.Provider>
    );
  },
);
RadioRoot.displayName = 'Radio';

export interface RadioContentProps
  extends Omit<
    React.LabelHTMLAttributes<HTMLLabelElement>,
    'className' | 'children'
  > {
  className?: string | ((state: RadioButtonRenderProps) => string);
  children?:
    | React.ReactNode
    | ((state: RadioButtonRenderProps) => React.ReactNode);
}

/** Área pulsable: control + etiqueta. */
const RadioContent = React.forwardRef<HTMLLabelElement, RadioContentProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useRadioContext('Radio.Content');
    return (
      <label
        ref={ref}
        htmlFor={ctx.inputId}
        data-slot="radio-content"
        data-hovered={ctx.isHovered || undefined}
        data-pressed={ctx.isPressed || undefined}
        data-focus-visible={ctx.isFocusVisible || undefined}
        className={cn(
          'radio__content relative inline-flex items-center gap-3 text-sm font-medium text-foreground outline-none select-none',
          ctx.isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
          typeof className === 'function' ? className(ctx) : className,
        )}
        {...props}
      >
        {renderChildren(children, ctx)}
      </label>
    );
  },
);
RadioContent.displayName = 'Radio.Content';

export interface RadioControlProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'className' | 'children'> {
  className?: string | ((state: RadioButtonRenderProps) => string);
  children?:
    | React.ReactNode
    | ((state: RadioButtonRenderProps) => React.ReactNode);
}

/** Círculo exterior del radio. */
const RadioControl = React.forwardRef<HTMLSpanElement, RadioControlProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useRadioContext('Radio.Control');
    const accent = ctx.isInvalid ? 'var(--destructive)' : 'var(--primary)';
    const accentPressed = ctx.isInvalid
      ? 'color-mix(in srgb, var(--destructive) 85%, #000)'
      : 'var(--ecme-primary-deep, var(--primary))';

    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-selected={ctx.isSelected || undefined}
        data-hovered={ctx.isHovered || undefined}
        data-pressed={ctx.isPressed || undefined}
        data-invalid={ctx.isInvalid || undefined}
        style={
          {
            '--radio-accent': ctx.isPressed ? accentPressed : accent,
          } as React.CSSProperties
        }
        className={cn(
          'radio__control relative inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border outline-none',
          '[transition:background-color_200ms_ease-out,border-color_200ms_ease-out,transform_100ms_ease-out] motion-reduce:transition-none',
          ctx.isSelected
            ? 'border-transparent bg-[var(--radio-accent)]'
            : ctx.variant === 'secondary'
              ? 'border-border bg-secondary shadow-none'
              : 'border-border bg-card shadow-sm',
          !ctx.isSelected &&
            ctx.isHovered &&
            'border-[color-mix(in_srgb,var(--foreground)_28%,var(--border))]',
          !ctx.isSelected && ctx.isInvalid && 'border-destructive',
          ctx.isPressed && 'scale-95',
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
RadioControl.displayName = 'Radio.Control';

export interface RadioIndicatorProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'className' | 'children'> {
  className?: string | ((state: RadioButtonRenderProps) => string);
  /** Indicador propio; por defecto el punto interior animado. */
  children?:
    | React.ReactNode
    | ((state: RadioButtonRenderProps) => React.ReactNode);
}

/**
 * Punto interior. Sin contenido propio escala respecto al control
 * (0.4286 al seleccionar, 0.5714 al presionar), como HeroUI.
 */
const RadioIndicator = React.forwardRef<HTMLSpanElement, RadioIndicatorProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useRadioContext('Radio.Indicator');
    const content = renderChildren(children, ctx);
    const scale = !ctx.isSelected ? 1 : ctx.isPressed ? 0.5714 : 0.4286;

    return (
      <span
        ref={ref}
        data-slot="radio-indicator"
        className={cn(
          'radio__indicator pointer-events-none absolute inset-0 flex items-center justify-center',
          ctx.isSelected ? 'text-on-primary' : 'text-transparent',
          typeof className === 'function' ? className(ctx) : className,
        )}
        {...props}
      >
        {content ?? (
          <span
            aria-hidden="true"
            style={{ scale: String(scale) }}
            className={cn(
              'size-full rounded-full',
              '[transition:scale_200ms_ease-out,background-color_200ms_ease-out] motion-reduce:transition-none',
              ctx.isSelected
                ? 'bg-on-primary'
                : ctx.variant === 'secondary'
                  ? 'bg-secondary'
                  : 'bg-card',
            )}
          />
        )}
      </span>
    );
  },
);
RadioIndicator.displayName = 'Radio.Indicator';

type RadioComponent = typeof RadioRoot & {
  Root: typeof RadioRoot;
  Content: typeof RadioContent;
  Control: typeof RadioControl;
  Indicator: typeof RadioIndicator;
};

export const Radio = Object.assign(RadioRoot, {
  Root: RadioRoot,
  Content: RadioContent,
  Control: RadioControl,
  Indicator: RadioIndicator,
}) as RadioComponent;

export { RadioContent, RadioControl, RadioIndicator };
