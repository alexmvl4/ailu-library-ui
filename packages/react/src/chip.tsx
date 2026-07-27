import * as React from 'react';
import { cn } from './cn';
import { colorTokens, type BadgeColor } from './badge';

/** Color semántico del chip. */
export type ChipColor = BadgeColor;

/** Estilo visual del chip. */
export type ChipVariant = 'primary' | 'secondary' | 'tertiary' | 'soft';

export type ChipSize = 'sm' | 'md' | 'lg';

const sizes: Record<ChipSize, string> = {
  sm: 'chip--sm rounded-xl px-1 py-0 text-xs',
  md: 'chip--md rounded-2xl px-2 py-0.5 text-xs',
  lg: 'chip--lg rounded-2xl px-3 py-1 text-sm',
};

const closeSizes: Record<ChipSize, string> = {
  sm: 'size-3',
  md: 'size-3.5',
  lg: 'size-4',
};

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color semántico. */
  color?: ChipColor;
  /** Estilo visual. */
  variant?: ChipVariant;
  /** Tamaño del chip. */
  size?: ChipSize;
  /** Contenido al inicio (icono, punto de estado…). */
  startContent?: React.ReactNode;
  /** Contenido al final. */
  endContent?: React.ReactNode;
  /** Reacciona al hover (fondo y elevación). */
  isHoverable?: boolean;
  /** Pulsable: foco, teclado y escala al presionar. */
  isPressable?: boolean;
  /** Desactiva la escala al presionar. */
  disableAnimation?: boolean;
  /** Deshabilita el chip interactivo. */
  isDisabled?: boolean;
  /** Se dispara al pulsar (requiere isPressable). */
  onPress?: (event: React.MouseEvent<HTMLSpanElement>) => void;
  /** Muestra el botón de cierre y se llama al pulsarlo. */
  onClose?: () => void;
}

const ChipRoot = React.forwardRef<HTMLSpanElement, ChipProps>(
  (
    {
      className,
      color = 'default',
      variant = 'secondary',
      size = 'md',
      startContent,
      endContent,
      isHoverable = false,
      isPressable = false,
      disableAnimation = false,
      isDisabled = false,
      onPress,
      onClose,
      onClick,
      onKeyDown,
      onKeyUp,
      children,
      style,
      role,
      tabIndex,
      ...props
    },
    ref,
  ) => {
    const [isPressed, setPressed] = React.useState(false);
    const tokens = colorTokens(variant, color);
    const interactive = isPressable && !isDisabled;

    // El texto plano se envuelve en Chip.Label, como en HeroUI.
    const content = React.Children.map(children, (child) =>
      typeof child === 'string' || typeof child === 'number' ? (
        <ChipLabel>{child}</ChipLabel>
      ) : (
        child
      ),
    );

    return (
      <span
        ref={ref}
        data-color={color}
        data-variant={variant}
        data-pressed={isPressed || undefined}
        data-disabled={isDisabled || undefined}
        role={interactive ? (role ?? 'button') : role}
        tabIndex={interactive ? (tabIndex ?? 0) : tabIndex}
        aria-disabled={isDisabled || undefined}
        style={
          {
            '--chip-bg': tokens.bg,
            '--chip-fg': tokens.fg,
            '--chip-border': tokens.border,
            ...style,
          } as React.CSSProperties
        }
        onClick={(event) => {
          if (isDisabled) return;
          onClick?.(event);
          if (interactive) onPress?.(event);
        }}
        onPointerDown={() => interactive && setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onKeyDown={(event) => {
          if (interactive && (event.key === ' ' || event.key === 'Enter')) {
            setPressed(true);
            if (event.key === ' ') event.preventDefault();
          }
          onKeyDown?.(event);
        }}
        onKeyUp={(event) => {
          if (interactive && (event.key === ' ' || event.key === 'Enter')) {
            setPressed(false);
            onPress?.(event as unknown as React.MouseEvent<HTMLSpanElement>);
          }
          onKeyUp?.(event);
        }}
        className={cn(
          'chip inline-flex w-fit shrink-0 items-center gap-0.5 border font-medium leading-5',
          'border-[var(--chip-border)] bg-[var(--chip-bg)] text-[var(--chip-fg)]',
          `chip--${variant} chip--${color}`,
          sizes[size],
          '[&_svg]:size-3.5 [&_svg]:shrink-0',
          (isHoverable || interactive) &&
            '[transition:transform_200ms_cubic-bezier(0.4,0,0.2,1),background-color_150ms_ease-out,box-shadow_150ms_ease-out,border-color_150ms_ease-out] motion-reduce:transition-none',
          (isHoverable || interactive) && 'hover:brightness-95 hover:shadow-soft',
          interactive && 'cursor-pointer select-none outline-none',
          interactive &&
            !disableAnimation &&
            'transform-gpu active:scale-95 data-[pressed=true]:scale-95',
          interactive &&
            'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          isDisabled && 'chip--disabled pointer-events-none opacity-50',
          className,
        )}
        {...props}
      >
        {startContent}
        {content}
        {endContent}
        {onClose ? (
          <button
            type="button"
            aria-label="Quitar"
            disabled={isDisabled}
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            className={cn(
              'chip__close ms-0.5 grid place-items-center rounded-full text-current opacity-60 outline-none',
              '[transition:opacity_150ms_ease-out,transform_150ms_ease-out] hover:opacity-100 active:scale-90 motion-reduce:transition-none',
              'focus-visible:ring-2 focus-visible:ring-ring',
              closeSizes[size],
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              className="size-full"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : null}
      </span>
    );
  },
);
ChipRoot.displayName = 'Chip';

/** Texto del chip. */
export const ChipLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn('chip__label px-0.5', className)} {...props} />
));
ChipLabel.displayName = 'Chip.Label';

type ChipComponent = typeof ChipRoot & {
  Root: typeof ChipRoot;
  Label: typeof ChipLabel;
};

export const Chip = Object.assign(ChipRoot, {
  Root: ChipRoot,
  Label: ChipLabel,
}) as ChipComponent;
