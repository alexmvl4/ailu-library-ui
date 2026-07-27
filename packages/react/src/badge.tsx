import * as React from 'react';
import { cn } from './cn';

/** Color semántico del badge. */
export type BadgeColor = 'default' | 'accent' | 'success' | 'warning' | 'danger';

/** Estilo visual del badge. */
export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'soft'
  | 'outline'
  // Alias retrocompatibles (se traducen a variant + color).
  | 'default'
  | 'destructive';

export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgePlacement =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left';

/** Marca que el badge está dentro de un Badge.Anchor y debe posicionarse. */
const AnchorContext = React.createContext(false);

/** Traduce los valores heredados de `variant` a la API nueva. */
const legacyVariants: Record<string, { variant: string; color: BadgeColor }> = {
  default: { variant: 'primary', color: 'accent' },
  destructive: { variant: 'primary', color: 'danger' },
  success: { variant: 'primary', color: 'success' },
  warning: { variant: 'primary', color: 'warning' },
};

/** Fondo y texto por combinación variante + color, con los tokens del tema. */
export function colorTokens(
  variant: 'primary' | 'secondary' | 'soft' | 'tertiary' | 'outline',
  color: BadgeColor,
) {
  const accents: Record<
    BadgeColor,
    { solid: string; fg: string; soft: string }
  > = {
    default: {
      solid: 'var(--secondary)',
      fg: 'var(--secondary-foreground)',
      soft: 'color-mix(in srgb, var(--foreground) 8%, var(--card))',
    },
    accent: {
      solid: 'var(--primary)',
      fg: 'var(--ecme-on-primary, #fff)',
      soft: 'color-mix(in srgb, var(--primary) 14%, var(--card))',
    },
    success: {
      solid: 'var(--success)',
      fg: 'var(--success-foreground)',
      soft: 'color-mix(in srgb, var(--success) 14%, var(--card))',
    },
    warning: {
      solid: 'var(--warning)',
      fg: 'var(--warning-foreground)',
      soft: 'color-mix(in srgb, var(--warning) 18%, var(--card))',
    },
    danger: {
      solid: 'var(--destructive)',
      fg: 'var(--destructive-foreground)',
      soft: 'color-mix(in srgb, var(--destructive) 14%, var(--card))',
    },
  };

  const tone = accents[color];
  const softFg = color === 'default' ? 'var(--foreground)' : tone.solid;

  switch (variant) {
    case 'primary':
      return { bg: tone.solid, fg: tone.fg, border: 'transparent' };
    case 'soft':
      return { bg: tone.soft, fg: softFg, border: 'transparent' };
    case 'tertiary':
      return { bg: 'transparent', fg: softFg, border: 'transparent' };
    case 'outline':
      return { bg: 'transparent', fg: softFg, border: 'var(--border)' };
    case 'secondary':
    default:
      return {
        bg: 'var(--secondary)',
        fg: color === 'default' ? 'var(--secondary-foreground)' : tone.solid,
        border: 'var(--border)',
      };
  }
}

const sizes: Record<BadgeSize, string> = {
  sm: 'badge--sm min-h-4 min-w-4 rounded-xl px-1 text-[10px] leading-[1.34]',
  md: 'badge--md min-h-5 min-w-5 rounded-3xl px-1.5 text-xs leading-[1.34]',
  lg: 'badge--lg min-h-6 min-w-6 rounded-2xl px-2 text-sm leading-[1.43]',
};

/** Tamaño del punto cuando el badge no tiene contenido. */
const dotSizes: Record<BadgeSize, string> = {
  sm: 'size-2 min-h-0 min-w-0 p-0',
  md: 'size-2.5 min-h-0 min-w-0 p-0',
  lg: 'size-3 min-h-0 min-w-0 p-0',
};

const placements: Record<BadgePlacement, string> = {
  'top-right':
    'badge--top-right absolute top-0 right-0 translate-x-1/4 -translate-y-1/4',
  'top-left':
    'badge--top-left absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4',
  'bottom-right':
    'badge--bottom-right absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4',
  'bottom-left':
    'badge--bottom-left absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color semántico. */
  color?: BadgeColor;
  /** Estilo visual; acepta los alias antiguos. */
  variant?: BadgeVariant;
  /** Tamaño del badge. */
  size?: BadgeSize;
  /** Posición respecto al Badge.Anchor. */
  placement?: BadgePlacement;
  /** Reacciona al hover (fondo y elevación). */
  isHoverable?: boolean;
  /** Pulsable: foco, teclado y escala al presionar. */
  isPressable?: boolean;
  /** Desactiva la escala al presionar. */
  disableAnimation?: boolean;
  /** Se dispara al pulsar (requiere isPressable). */
  onPress?: (event: React.MouseEvent<HTMLSpanElement>) => void;
}

const BadgeRoot = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      color = 'default',
      variant = 'secondary',
      size = 'md',
      placement = 'top-right',
      isHoverable = false,
      isPressable = false,
      disableAnimation = false,
      onPress,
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
    const anchored = React.useContext(AnchorContext);
    const [isPressed, setPressed] = React.useState(false);

    const legacy = legacyVariants[variant as string];
    const resolvedVariant = (legacy?.variant ?? variant) as Parameters<
      typeof colorTokens
    >[0];
    const resolvedColor = legacy?.color ?? color;
    const tokens = colorTokens(resolvedVariant, resolvedColor);

    const isDot = children === undefined || children === null;
    const interactive = isPressable;

    // El texto plano se envuelve en Badge.Label, como en HeroUI.
    const content = React.Children.map(children, (child) =>
      typeof child === 'string' || typeof child === 'number' ? (
        <BadgeLabel>{child}</BadgeLabel>
      ) : (
        child
      ),
    );

    return (
      <span
        ref={ref}
        data-color={resolvedColor}
        data-variant={resolvedVariant}
        data-pressed={isPressed || undefined}
        role={interactive ? (role ?? 'button') : role}
        tabIndex={interactive ? (tabIndex ?? 0) : tabIndex}
        style={
          {
            '--badge-bg': tokens.bg,
            '--badge-fg': tokens.fg,
            '--badge-border': tokens.border,
            ...style,
          } as React.CSSProperties
        }
        onClick={(event) => {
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
          'badge inline-flex shrink-0 items-center justify-center gap-0.5 border font-medium',
          'border-[var(--badge-border)] bg-[var(--badge-bg)] text-[var(--badge-fg)]',
          `badge--${resolvedVariant} badge--${resolvedColor}`,
          sizes[size],
          isDot && `${dotSizes[size]} rounded-full`,
          anchored && placements[placement],
          (isHoverable || interactive) &&
            '[transition:transform_200ms_cubic-bezier(0.4,0,0.2,1),background-color_150ms_ease-out,box-shadow_150ms_ease-out] motion-reduce:transition-none',
          (isHoverable || interactive) && 'hover:brightness-95 hover:shadow-soft',
          interactive && 'cursor-pointer select-none outline-none',
          interactive &&
            !disableAnimation &&
            'transform-gpu active:scale-95 data-[pressed=true]:scale-95',
          interactive &&
            'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          className,
        )}
        {...props}
      >
        {content}
      </span>
    );
  },
);
BadgeRoot.displayName = 'Badge';

/** Texto del badge. */
export const BadgeLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn('badge__label px-0.5', className)} {...props} />
));
BadgeLabel.displayName = 'Badge.Label';

/** Contenedor que ancla el badge a otro elemento (avatar, botón, icono…). */
export const BadgeAnchor = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => (
  <AnchorContext.Provider value={true}>
    <span
      ref={ref}
      className={cn('badge-anchor relative inline-flex shrink-0', className)}
      {...props}
    >
      {children}
    </span>
  </AnchorContext.Provider>
));
BadgeAnchor.displayName = 'Badge.Anchor';

type BadgeComponent = typeof BadgeRoot & {
  Root: typeof BadgeRoot;
  Label: typeof BadgeLabel;
  Anchor: typeof BadgeAnchor;
};

export const Badge = Object.assign(BadgeRoot, {
  Root: BadgeRoot,
  Label: BadgeLabel,
  Anchor: BadgeAnchor,
}) as BadgeComponent;
