import * as React from 'react';
import { cn } from './cn';

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarVariant = 'default' | 'soft';
export type AvatarColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

const sizes: Record<AvatarSize, string> = {
  sm: 'avatar--sm size-8 rounded-2xl text-xs',
  md: 'avatar--md size-10 rounded-3xl text-sm',
  lg: 'avatar--lg size-12 rounded-3xl text-base',
};

/** Color del texto (y del fondo en la variante soft) del respaldo. */
const fallbackColors: Record<AvatarColor, { fg: string; soft: string }> = {
  default: {
    fg: 'var(--muted-foreground)',
    soft: 'color-mix(in srgb, var(--foreground) 8%, var(--card))',
  },
  accent: {
    fg: 'var(--primary)',
    soft: 'color-mix(in srgb, var(--primary) 14%, var(--card))',
  },
  success: {
    fg: 'var(--success)',
    soft: 'color-mix(in srgb, var(--success) 14%, var(--card))',
  },
  warning: {
    fg: 'var(--warning)',
    soft: 'color-mix(in srgb, var(--warning) 18%, var(--card))',
  },
  danger: {
    fg: 'var(--destructive)',
    soft: 'color-mix(in srgb, var(--destructive) 14%, var(--card))',
  },
};

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** URL de la imagen. */
  src?: string;
  /** Texto alternativo de la imagen. */
  alt?: string;
  /** Iniciales o contenido de respaldo si no hay imagen o falla. */
  fallback?: React.ReactNode;
  /** Tamaño del avatar. */
  size?: AvatarSize;
  /** Estilo del respaldo: `soft` colorea el fondo. */
  variant?: AvatarVariant;
  /** Color semántico del respaldo. */
  color?: AvatarColor;
  /** Reacciona al hover con elevación. */
  isHoverable?: boolean;
  /** Pulsable: foco, teclado y escala al presionar. */
  isPressable?: boolean;
  /** Desactiva la escala al presionar. */
  disableAnimation?: boolean;
  /** Se dispara al pulsar (requiere isPressable). */
  onPress?: (event: React.MouseEvent<HTMLSpanElement>) => void;
}

const AvatarRoot = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      className,
      src,
      alt = '',
      fallback,
      size = 'md',
      variant = 'default',
      color = 'default',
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
    const [failed, setFailed] = React.useState(false);
    const [loaded, setLoaded] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);

    const showImage = !!src && !failed;
    const tone = fallbackColors[color];
    const interactive = isPressable;

    return (
      <span
        ref={ref}
        data-color={color}
        data-variant={variant}
        data-pressed={isPressed || undefined}
        role={interactive ? (role ?? 'button') : role}
        tabIndex={interactive ? (tabIndex ?? 0) : tabIndex}
        style={
          {
            '--avatar-fg': tone.fg,
            '--avatar-bg':
              variant === 'soft'
                ? tone.soft
                : 'color-mix(in srgb, var(--foreground) 8%, var(--card))',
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
          'avatar relative inline-flex shrink-0 items-center justify-center overflow-hidden font-medium',
          'bg-[var(--avatar-bg)] text-[var(--avatar-fg)]',
          `avatar--${variant}`,
          sizes[size],
          (isHoverable || interactive) &&
            '[transition:transform_200ms_cubic-bezier(0.4,0,0.2,1),box-shadow_150ms_ease-out] motion-reduce:transition-none',
          (isHoverable || interactive) && 'hover:shadow-card',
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
        {showImage ? (
          <img
            src={src}
            alt={alt}
            data-slot="avatar-image"
            // Si la imagen ya estaba en caché, onLoad no dispara tras hidratar.
            ref={(node) => {
              if (node?.complete && node.naturalWidth > 0) setLoaded(true);
            }}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={cn(
              'avatar__image absolute inset-0 aspect-square size-full object-cover',
              'transition-opacity duration-250 motion-reduce:transition-none',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        ) : null}
        {/* El respaldo se retira cuando la imagen ya pintó, para no taparla. */}
        {showImage && loaded ? null : (
          <span
            data-slot="avatar-fallback"
            className={cn(
              'avatar__fallback flex size-full items-center justify-center',
              `avatar__fallback--${color}`,
            )}
            aria-hidden={!!alt}
          >
            {children ?? fallback ?? alt.slice(0, 2).toUpperCase()}
          </span>
        )}
      </span>
    );
  },
);
AvatarRoot.displayName = 'Avatar';

/** Imagen del avatar, para composición manual. */
export const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, ...props }, ref) => (
  <img
    ref={ref}
    data-slot="avatar-image"
    className={cn(
      'avatar__image absolute inset-0 aspect-square size-full object-cover transition-opacity duration-250 motion-reduce:transition-none',
      className,
    )}
    {...props}
  />
));
AvatarImage.displayName = 'Avatar.Image';

/** Respaldo del avatar (iniciales o icono). */
export const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="avatar-fallback"
    className={cn(
      'avatar__fallback flex size-full items-center justify-center',
      className,
    )}
    {...props}
  />
));
AvatarFallback.displayName = 'Avatar.Fallback';

/** Pila de avatares solapados. */
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Número máximo visible; el resto se resume en un contador. */
  max?: number;
  /** Tamaño aplicado al contador sobrante. */
  size?: AvatarSize;
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max, size = 'md', children, ...props }, ref) => {
    const items = React.Children.toArray(children);
    const visible = max ? items.slice(0, max) : items;
    const rest = items.length - visible.length;

    return (
      <div
        ref={ref}
        className={cn(
          'avatar-group flex items-center -space-x-2 [&>*]:ring-2 [&>*]:ring-card',
          className,
        )}
        {...props}
      >
        {visible}
        {rest > 0 ? (
          <AvatarRoot size={size} variant="soft" color="default">
            +{rest}
          </AvatarRoot>
        ) : null}
      </div>
    );
  },
);
AvatarGroup.displayName = 'Avatar.Group';

type AvatarComponent = typeof AvatarRoot & {
  Root: typeof AvatarRoot;
  Image: typeof AvatarImage;
  Fallback: typeof AvatarFallback;
  Group: typeof AvatarGroup;
};

export const Avatar = Object.assign(AvatarRoot, {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
  Group: AvatarGroup,
}) as AvatarComponent;
