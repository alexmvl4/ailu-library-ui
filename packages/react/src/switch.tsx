import * as React from 'react';
import { cn } from './cn';

export type SwitchSize = 'sm' | 'md' | 'lg';

/** Estado expuesto en los render props del switch. */
export interface SwitchRenderProps {
  isSelected: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isHovered: boolean;
  isPressed: boolean;
  isFocusVisible: boolean;
}

export interface SwitchProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'size' | 'onChange' | 'children'
  > {
  /** Estado activo (controlado). */
  isSelected?: boolean;
  /** Estado activo inicial (no controlado). */
  defaultSelected?: boolean;
  /** Deshabilita el control. */
  isDisabled?: boolean;
  /** Sólo lectura: no cambia al interactuar. */
  isReadOnly?: boolean;
  /** Tamaño del switch. */
  size?: SwitchSize;
  /** Texto de ayuda bajo la etiqueta. */
  description?: React.ReactNode;
  /** Contenido dentro del pulgar cuando está activo/inactivo. */
  thumbIcon?: React.ReactNode;
  /** Desactiva la animación del pulgar. */
  disableAnimation?: boolean;
  /** Se dispara al alternar. */
  onChange?: (isSelected: boolean) => void;
  /** Alias retrocompatible de onChange. */
  onCheckedChange?: (checked: boolean) => void;
  /** Alias retrocompatible de isSelected. */
  checked?: boolean;
  /** Alias retrocompatible de defaultSelected. */
  defaultChecked?: boolean;
  /** Etiqueta, o función que recibe el estado. */
  children?: React.ReactNode | ((state: SwitchRenderProps) => React.ReactNode);
}

/** Pista (track) por tamaño. */
const trackSizes: Record<SwitchSize, string> = {
  sm: 'switch--sm h-4 w-8 rounded-lg',
  md: 'switch--md h-5 w-10 rounded-xl',
  lg: 'switch--lg h-6 w-12 rounded-xl',
};

/** Pulgar por tamaño: alto, ancho y desplazamiento al activarse. */
const thumbSizes: Record<SwitchSize, string> = {
  sm: 'h-3 w-[1.03125rem] rounded-md',
  md: 'h-4 w-[1.375rem] rounded-lg',
  lg: 'h-5 w-[1.71875rem] rounded-xl',
};

const thumbOffsets: Record<SwitchSize, string> = {
  sm: 'ms-[calc(100%-1.15625rem)]',
  md: 'ms-[calc(100%-1.5rem)]',
  lg: 'ms-[calc(100%-1.84375rem)]',
};

const descriptionIndent: Record<SwitchSize, string> = {
  sm: 'ps-[calc(2rem+0.75rem)]',
  md: 'ps-[calc(2.5rem+0.75rem)]',
  lg: 'ps-[calc(3rem+0.75rem)]',
};

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      className,
      isSelected,
      defaultSelected,
      checked,
      defaultChecked,
      isDisabled,
      disabled,
      isReadOnly = false,
      size = 'md',
      description,
      thumbIcon,
      disableAnimation = false,
      onChange,
      onCheckedChange,
      children,
      id,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;

    const controlled = isSelected ?? checked;
    const [uncontrolled, setUncontrolled] = React.useState(
      defaultSelected ?? defaultChecked ?? false,
    );
    const on = controlled ?? uncontrolled;

    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocusVisible, setFocusVisible] = React.useState(false);

    const resolvedDisabled = isDisabled ?? disabled ?? false;

    const state: SwitchRenderProps = {
      isSelected: on,
      isDisabled: resolvedDisabled,
      isReadOnly,
      isHovered,
      isPressed,
      isFocusVisible,
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (isReadOnly) {
        event.preventDefault();
        return;
      }
      const next = event.target.checked;
      if (controlled === undefined) setUncontrolled(next);
      onChange?.(next);
      onCheckedChange?.(next);
    };

    return (
      <div
        data-selected={on || undefined}
        data-disabled={resolvedDisabled || undefined}
        data-hovered={isHovered || undefined}
        data-pressed={isPressed || undefined}
        className={cn(
          'switch flex flex-col items-start gap-1',
          `switch--${size}`,
          resolvedDisabled && 'opacity-50',
        )}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => !resolvedDisabled && setPressed(true)}
        onPointerUp={() => setPressed(false)}
      >
        <label
          htmlFor={inputId}
          data-slot="switch-content"
          data-hovered={isHovered || undefined}
          data-pressed={isPressed || undefined}
          data-focus-visible={isFocusVisible || undefined}
          className={cn(
            'switch__content inline-flex items-center gap-3 text-sm font-medium text-foreground select-none',
            resolvedDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
          )}
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            role="switch"
            className="sr-only"
            checked={on}
            disabled={resolvedDisabled}
            readOnly={isReadOnly}
            aria-checked={on}
            aria-describedby={description ? `${inputId}-description` : undefined}
            onChange={handleChange}
            onFocus={(event) =>
              setFocusVisible(event.currentTarget.matches(':focus-visible'))
            }
            onBlur={() => {
              setFocusVisible(false);
              setPressed(false);
            }}
            {...props}
          />

          {/* Pista */}
          <span
            aria-hidden="true"
            data-slot="switch-control"
            className={cn(
              'switch__control relative flex shrink-0 items-center overflow-hidden',
              trackSizes[size],
              '[transition:background-color_250ms_cubic-bezier(0.4,0,0.2,1),box-shadow_150ms_ease-out] motion-reduce:transition-none',
              on
                ? isHovered || isPressed
                  ? 'bg-primary-deep'
                  : 'bg-primary'
                : isHovered || isPressed
                  ? 'bg-[color-mix(in_srgb,var(--foreground)_16%,var(--secondary))]'
                  : 'bg-[color-mix(in_srgb,var(--foreground)_10%,var(--secondary))]',
              isFocusVisible &&
                'ring-2 ring-[color-mix(in_srgb,var(--primary)_35%,transparent)] ring-offset-2 ring-offset-background',
              className,
            )}
          >
            {/* Pulgar: se desplaza con margen, como HeroUI */}
            <span
              data-slot="switch-thumb"
              className={cn(
                'switch__thumb flex origin-center items-center justify-center bg-white text-black shadow-soft',
                thumbSizes[size],
                on ? thumbOffsets[size] : 'ms-0.5',
                !disableAnimation &&
                  '[transition:margin_300ms_cubic-bezier(0.3,0,0,1),background-color_200ms_ease-out] motion-reduce:transition-none',
                on && 'text-primary',
              )}
            >
              {thumbIcon}
            </span>
          </span>

          {typeof children === 'function' ? children(state) : children}
        </label>

        {description ? (
          <span
            id={`${inputId}-description`}
            data-slot="description"
            className={cn(
              'w-full min-w-0 text-xs text-muted-foreground select-none',
              descriptionIndent[size],
            )}
          >
            {description}
          </span>
        ) : null}
      </div>
    );
  },
);

Switch.displayName = 'Switch';
