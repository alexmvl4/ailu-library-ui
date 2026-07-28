import * as React from 'react';
import { cn } from './cn';
import type { DataAttributes } from './data-attrs';

/**
 * Variantes visuales. `default` y `destructive` se mantienen como alias
 * retrocompatibles de `primary` y `danger`.
 */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-soft'
  | 'default'
  | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg';

/** Estado expuesto al usar `children`/`render` como función. */
export interface ButtonRenderProps {
  isPending: boolean;
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
}

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Estilo visual del botón. */
  variant?: ButtonVariant;
  /** Tamaño del botón. */
  size?: ButtonSize;
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean;
  /** Deshabilita el botón (equivale a `disabled`). */
  isDisabled?: boolean;
  /** Estado de carga: muestra spinner y bloquea la interacción. */
  isPending?: boolean;
  /** Sólo contiene un icono: el botón se vuelve cuadrado. */
  isIconOnly?: boolean;
  /** Desactiva la animación de escala al presionar. */
  disableAnimation?: boolean;
  /** Indicador de carga personalizado. */
  spinner?: React.ReactNode;
  /** Se dispara al presionar (ratón, touch o teclado). */
  onPress?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Contenido, o función que recibe el estado del botón. */
  children?: React.ReactNode | ((state: ButtonRenderProps) => React.ReactNode);
  /** Sustituye el elemento DOM renderizado. */
  render?: (
    props: React.ButtonHTMLAttributes<HTMLButtonElement> &
      DataAttributes & {
        ref: React.Ref<HTMLButtonElement>;
      },
    state: ButtonRenderProps,
  ) => React.ReactNode;
}

const variantAlias: Record<string, string> = {
  default: 'primary',
  destructive: 'danger',
};

const base =
  'button relative isolate inline-flex w-fit origin-center items-center justify-center gap-2 whitespace-nowrap rounded-3xl px-4 text-sm font-medium outline-none select-none transform-gpu will-change-transform ' +
  '[transition:transform_250ms_cubic-bezier(0.4,0,0.2,1),background-color_100ms_ease-out,box-shadow_100ms_ease-out,border-color_100ms_ease-out] motion-reduce:transition-none ' +
  'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 ' +
  'data-[pending=true]:pointer-events-none ' +
  '[&_svg:not([data-slot=spinner])]:pointer-events-none [&_svg:not([data-slot=spinner])]:-mx-0.5 [&_svg:not([data-slot=spinner])]:size-4 [&_svg:not([data-slot=spinner])]:shrink-0';

const variants: Record<string, string> = {
  primary:
    'button--primary bg-primary text-on-primary hover:bg-primary-deep data-[hovered=true]:bg-primary-deep data-[pressed=true]:bg-primary-deep',
  secondary:
    'button--secondary bg-[color-mix(in_srgb,var(--primary)_14%,var(--card))] text-primary hover:bg-[color-mix(in_srgb,var(--primary)_22%,var(--card))] data-[hovered=true]:bg-[color-mix(in_srgb,var(--primary)_22%,var(--card))] data-[pressed=true]:bg-[color-mix(in_srgb,var(--primary)_22%,var(--card))]',
  tertiary:
    'button--tertiary bg-secondary text-foreground hover:bg-[color-mix(in_srgb,var(--foreground)_8%,var(--secondary))] data-[hovered=true]:bg-[color-mix(in_srgb,var(--foreground)_8%,var(--secondary))] data-[pressed=true]:bg-[color-mix(in_srgb,var(--foreground)_8%,var(--secondary))]',
  outline:
    'button--outline border border-border bg-transparent text-foreground hover:bg-muted data-[hovered=true]:bg-muted data-[pressed=true]:bg-muted',
  ghost:
    'button--ghost bg-transparent text-foreground hover:bg-muted data-[hovered=true]:bg-muted data-[pressed=true]:bg-muted',
  danger:
    'button--danger bg-destructive text-destructive-foreground hover:bg-[color-mix(in_srgb,var(--destructive)_85%,#000)] data-[hovered=true]:bg-[color-mix(in_srgb,var(--destructive)_85%,#000)] data-[pressed=true]:bg-[color-mix(in_srgb,var(--destructive)_85%,#000)]',
  'danger-soft':
    'button--danger-soft bg-[color-mix(in_srgb,var(--destructive)_14%,var(--card))] text-destructive hover:bg-[color-mix(in_srgb,var(--destructive)_22%,var(--card))] data-[hovered=true]:bg-[color-mix(in_srgb,var(--destructive)_22%,var(--card))] data-[pressed=true]:bg-[color-mix(in_srgb,var(--destructive)_22%,var(--card))]',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'button--sm h-9 px-3 text-sm md:h-8',
  md: 'button--md h-10 md:h-9',
  lg: 'button--lg h-11 px-5 text-base md:h-10',
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: 'w-9 md:w-8',
  md: 'w-10 md:w-9',
  lg: 'w-11 md:w-10',
};

/** La escala al presionar se atenúa a mayor tamaño, igual que HeroUI. */
const pressScale: Record<ButtonSize, string> = {
  sm: 'active:scale-[0.98] data-[pressed=true]:scale-[0.98]',
  md: 'active:scale-[0.97] data-[pressed=true]:scale-[0.97]',
  lg: 'active:scale-[0.96] data-[pressed=true]:scale-[0.96]',
};

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      data-slot="spinner"
      className={cn('size-4 shrink-0 animate-spin', className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        className="opacity-25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      isDisabled,
      isPending = false,
      isIconOnly = false,
      disableAnimation = false,
      spinner,
      onPress,
      onClick,
      children,
      render,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocused, setFocused] = React.useState(false);
    const [isFocusVisible, setFocusVisible] = React.useState(false);

    const disabled = isDisabled ?? props.disabled ?? false;
    const resolvedVariant = variantAlias[variant] ?? variant;

    const state: ButtonRenderProps = {
      isPending,
      isPressed,
      isHovered,
      isFocused,
      isFocusVisible,
      isDisabled: disabled,
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || isPending) return;
      onClick?.(event);
      onPress?.(event);
    };

    const domProps: React.ButtonHTMLAttributes<HTMLButtonElement> &
      DataAttributes & { ref: React.Ref<HTMLButtonElement> } = {
      ...props,
      ref,
      type,
      disabled,
      'aria-disabled': disabled || undefined,
      'data-hovered': isHovered || undefined,
      'data-pressed': isPressed || undefined,
      'data-focused': isFocused || undefined,
      'data-focus-visible': isFocusVisible || undefined,
      'data-pending': isPending || undefined,
      onClick: handleClick,
      onPointerEnter: (event) => {
        setHovered(true);
        props.onPointerEnter?.(event);
      },
      onPointerLeave: (event) => {
        setHovered(false);
        setPressed(false);
        props.onPointerLeave?.(event);
      },
      onPointerDown: (event) => {
        setPressed(true);
        props.onPointerDown?.(event);
      },
      onPointerUp: (event) => {
        setPressed(false);
        props.onPointerUp?.(event);
      },
      onFocus: (event) => {
        setFocused(true);
        setFocusVisible(event.currentTarget.matches(':focus-visible'));
        props.onFocus?.(event);
      },
      onBlur: (event) => {
        setFocused(false);
        setFocusVisible(false);
        setPressed(false);
        props.onBlur?.(event);
      },
      onKeyDown: (event) => {
        if (event.key === ' ' || event.key === 'Enter') setPressed(true);
        props.onKeyDown?.(event);
      },
      onKeyUp: (event) => {
        if (event.key === ' ' || event.key === 'Enter') setPressed(false);
        props.onKeyUp?.(event);
      },
      className: cn(
        base,
        variants[resolvedVariant] ?? variants.primary,
        sizes[size],
        !disableAnimation && pressScale[size],
        isIconOnly && `button--icon-only p-0 ${iconOnlySizes[size]}`,
        fullWidth && 'button--full-width w-full',
        className,
      ),
      children: (
        <>
          {isPending ? (spinner ?? <Spinner />) : null}
          {typeof children === 'function' ? children(state) : children}
        </>
      ),
    };

    if (render) return <>{render(domProps, state)}</>;

    return <button {...domProps} />;
  },
);

Button.displayName = 'Button';

export { Spinner as ButtonSpinner };
