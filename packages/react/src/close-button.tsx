import * as React from 'react';
import { cn } from './cn';

/** Estado expuesto cuando `children` se pasa como función. */
export interface CloseButtonRenderProps {
  isHovered: boolean;
  isPressed: boolean;
  isFocused: boolean;
  isDisabled: boolean;
}

export interface CloseButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: 'default';
  /** Deshabilita el botón. Alias de `disabled` para alinear con HeroUI. */
  isDisabled?: boolean;
  /** Se dispara al pulsar. */
  onPress?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode | ((state: CloseButtonRenderProps) => React.ReactNode);
}

/** Icono por defecto (SVG inline, sin dependencias). */
const CloseIcon = (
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
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

/**
 * Botón de cierre para overlays, tags y mensajes descartables.
 *
 * Lleva `aria-label="Cerrar"` por defecto: al no tener texto visible, sin él
 * quedaría sin nombre accesible.
 */
export const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(
  (
    {
      className,
      variant = 'default',
      isDisabled,
      disabled,
      onPress,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocused, setFocused] = React.useState(false);
    const resolvedDisabled = isDisabled ?? disabled ?? false;

    const state: CloseButtonRenderProps = {
      isHovered,
      isPressed,
      isFocused,
      isDisabled: resolvedDisabled,
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label={props['aria-label'] ?? 'Cerrar'}
        disabled={resolvedDisabled}
        data-variant={variant}
        data-hovered={isHovered || undefined}
        data-pressed={isPressed || undefined}
        data-focused={isFocused || undefined}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          setPressed(false);
        }}
        onClick={(event) => {
          onClick?.(event);
          onPress?.(event);
        }}
        className={cn(
          'close-button inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground',
          'transition-colors hover:bg-muted hover:text-foreground active:bg-muted',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {typeof children === 'function'
          ? children(state)
          : (children ?? CloseIcon)}
      </button>
    );
  },
);
CloseButton.displayName = 'CloseButton';
