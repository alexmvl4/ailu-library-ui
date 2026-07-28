import * as React from 'react';
import { cn } from './cn';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
  type CardVariant,
} from './card';

export interface CardDoubleProps extends CardProps {
  /**
   * Prominencia de la tarjeta interna. Por defecto se escoge el nivel contiguo
   * al de la externa para que las dos superficies se distingan entre sí.
   */
  innerVariant?: CardVariant;
  /** Clases para la tarjeta interna que envuelve el body. */
  innerClassName?: string;
}

/**
 * Nivel contiguo al de la tarjeta externa: sin esto, anidar `default` dentro de
 * `default` daría dos superficies del mismo color y el anidamiento no se leería.
 */
const nestedVariant: Record<CardVariant, CardVariant> = {
  transparent: 'default',
  default: 'secondary',
  secondary: 'tertiary',
  tertiary: 'secondary',
};

const CardDoubleContext = React.createContext<{
  variant: CardVariant;
  innerVariant?: CardVariant;
  innerClassName?: string;
}>({ variant: 'default' });

/**
 * Tarjeta anidada: misma anatomía que `Card`, pero el body se renderiza dentro
 * de una segunda tarjeta. Útil para destacar un bloque de contenido (un resumen,
 * un desglose de precio) sobre la superficie de la tarjeta contenedora.
 */
const CardDoubleRoot = React.forwardRef<HTMLDivElement, CardDoubleProps>(
  (
    { variant = 'default', innerVariant, innerClassName, children, ...props },
    ref,
  ) => (
    <CardDoubleContext.Provider value={{ variant, innerVariant, innerClassName }}>
      <Card ref={ref} variant={variant} data-slot="card-double" {...props}>
        {children}
      </Card>
    </CardDoubleContext.Provider>
  ),
);
CardDoubleRoot.displayName = 'CardDouble';

export interface CardDoubleBodyProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Sobrescribe la prominencia de la tarjeta interna para esta instancia. */
  variant?: CardVariant;
}

/**
 * Body de la tarjeta doble: es la tarjeta interna. Sustituye a `Card.Content`.
 */
export const CardDoubleBody = React.forwardRef<
  HTMLDivElement,
  CardDoubleBodyProps
>(({ className, variant, children, ...props }, ref) => {
  const ctx = React.useContext(CardDoubleContext);
  const resolved = variant ?? ctx.innerVariant ?? nestedVariant[ctx.variant];

  return (
    <Card
      ref={ref}
      variant={resolved}
      data-slot="card-double-body"
      // `rounded-2xl` (menor que el `rounded-3xl` de la externa) mantiene el
      // radio concéntrico; con el mismo valor la interna se vería más cuadrada.
      className={cn(
        'card-double__body gap-2 rounded-2xl p-3',
        ctx.innerClassName,
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  );
});
CardDoubleBody.displayName = 'CardDouble.Body';

type CardDoubleComponent = typeof CardDoubleRoot & {
  Root: typeof CardDoubleRoot;
  Header: typeof CardHeader;
  Title: typeof CardTitle;
  Description: typeof CardDescription;
  Body: typeof CardDoubleBody;
  Content: typeof CardContent;
  Footer: typeof CardFooter;
};

export const CardDouble = Object.assign(CardDoubleRoot, {
  Root: CardDoubleRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Body: CardDoubleBody,
  Content: CardContent,
  Footer: CardFooter,
}) as CardDoubleComponent;
