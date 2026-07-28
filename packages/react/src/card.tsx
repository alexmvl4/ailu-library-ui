import * as React from 'react';
import { cn } from './cn';
import type { DataAttributes } from './data-attrs';

/** Nivel de prominencia de la tarjeta. */
export type CardVariant = 'transparent' | 'default' | 'secondary' | 'tertiary';

/** Estado expuesto cuando la tarjeta es interactiva. */
export interface CardRenderProps {
  isHovered: boolean;
  isPressed: boolean;
  isFocusVisible: boolean;
}

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Prominencia visual de la tarjeta. */
  variant?: CardVariant;
  /** Reacciona al hover con elevación y borde más marcado. */
  isHoverable?: boolean;
  /** Pulsable: recibe foco, responde al teclado y escala al presionar. */
  isPressable?: boolean;
  /** Desactiva la animación de escala al presionar. */
  disableAnimation?: boolean;
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean;
  /** Se dispara al pulsar (con isPressable o href). */
  onPress?: (event: React.MouseEvent<HTMLElement>) => void;
  /** Renderiza la tarjeta como enlace. */
  href?: string;
  children?: React.ReactNode | ((state: CardRenderProps) => React.ReactNode);
}

const variants: Record<CardVariant, string> = {
  transparent: 'card--transparent border-none bg-transparent shadow-none',
  default: 'card--default border border-border bg-card shadow-soft',
  secondary:
    'card--secondary border border-border bg-[color-mix(in_srgb,var(--foreground)_4%,var(--card))] shadow-soft',
  tertiary:
    'card--tertiary border border-border bg-[color-mix(in_srgb,var(--foreground)_8%,var(--card))] shadow-card',
};

const CardRoot = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      isHoverable = false,
      isPressable = false,
      disableAnimation = false,
      fullWidth = false,
      onPress,
      onClick,
      onKeyDown,
      onKeyUp,
      href,
      children,
      role,
      tabIndex,
      ...props
    },
    ref,
  ) => {
    const [isHovered, setHovered] = React.useState(false);
    const [isPressed, setPressed] = React.useState(false);
    const [isFocusVisible, setFocusVisible] = React.useState(false);

    const interactive = isPressable || !!href;
    const animated = isHoverable || interactive;
    const state: CardRenderProps = { isHovered, isPressed, isFocusVisible };

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      onClick?.(event as React.MouseEvent<HTMLDivElement>);
      onPress?.(event);
    };

    const common = {
      ...props,
      'data-variant': variant,
      'data-hovered': isHovered || undefined,
      'data-pressed': isPressed || undefined,
      'data-focus-visible': isFocusVisible || undefined,
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => {
        setHovered(false);
        setPressed(false);
      },
      onPointerDown: () => {
        if (interactive) setPressed(true);
      },
      onPointerUp: () => setPressed(false),
      onFocus: (event: React.FocusEvent<HTMLElement>) =>
        setFocusVisible(event.currentTarget.matches(':focus-visible')),
      onBlur: () => {
        setFocusVisible(false);
        setPressed(false);
      },
      className: cn(
        'card relative flex flex-col gap-3 overflow-visible rounded-3xl p-4 text-card-foreground',
        variants[variant],
        animated &&
          '[transition:transform_250ms_cubic-bezier(0.4,0,0.2,1),box-shadow_200ms_ease-out,border-color_200ms_ease-out,background-color_200ms_ease-out] motion-reduce:transition-none',
        animated &&
          'hover:border-[color-mix(in_srgb,var(--foreground)_18%,var(--border))] hover:shadow-card data-[hovered=true]:shadow-card',
        interactive && 'cursor-pointer select-none no-underline outline-none',
        interactive &&
          !disableAnimation &&
          'transform-gpu will-change-transform active:scale-[0.98] data-[pressed=true]:scale-[0.98]',
        interactive &&
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        fullWidth && 'w-full',
        className,
      ),
      children:
        typeof children === 'function'
          ? children(state)
          : (children as React.ReactNode),
    };

    if (href) {
      return (
        <a
          ref={ref as unknown as React.Ref<HTMLAnchorElement>}
          href={href}
          onClick={handleClick}
          {...(common as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      );
    }

    return (
      <div
        ref={ref}
        role={interactive ? (role ?? 'button') : role}
        tabIndex={interactive ? (tabIndex ?? 0) : tabIndex}
        onClick={interactive ? handleClick : onClick}
        onKeyDown={(event) => {
          if (interactive && (event.key === ' ' || event.key === 'Enter')) {
            setPressed(true);
            // Space no debe desplazar la página mientras la tarjeta tiene foco.
            if (event.key === ' ') event.preventDefault();
          }
          onKeyDown?.(event);
        }}
        onKeyUp={(event) => {
          if (interactive && (event.key === ' ' || event.key === 'Enter')) {
            setPressed(false);
            handleClick(event as unknown as React.MouseEvent<HTMLElement>);
          }
          onKeyUp?.(event);
        }}
        {...common}
      />
    );
  },
);
CardRoot.displayName = 'Card';

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('card__header flex flex-col', className)}
    {...props}
  />
));
CardHeader.displayName = 'Card.Header';

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'card__title text-sm leading-6 font-medium text-foreground',
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = 'Card.Title';

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      'card__description text-sm leading-5 text-muted-foreground',
      className,
    )}
    {...props}
  />
));
CardDescription.displayName = 'Card.Description';

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('card__content flex flex-1 flex-col gap-1', className)}
    {...props}
  />
));
CardContent.displayName = 'Card.Content';

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('card__footer flex flex-row items-center', className)}
    {...props}
  />
));
CardFooter.displayName = 'Card.Footer';

type CardComponent = typeof CardRoot & {
  Root: typeof CardRoot;
  Header: typeof CardHeader;
  Title: typeof CardTitle;
  Description: typeof CardDescription;
  Content: typeof CardContent;
  Footer: typeof CardFooter;
};

export const Card = Object.assign(CardRoot, {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
}) as CardComponent;
