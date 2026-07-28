import * as React from 'react';
import { cn } from './cn';

export type PaginationSize = 'sm' | 'md' | 'lg';

const sizes: Record<PaginationSize, string> = {
  sm: 'pagination--sm h-8 min-w-8 px-2 text-xs',
  md: 'pagination--md h-9 min-w-9 px-3 text-sm',
  lg: 'pagination--lg h-10 min-w-10 px-4 text-sm',
};

const SizeContext = React.createContext<PaginationSize>('md');

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  size?: PaginationSize;
}

/**
 * Navegación entre páginas de un listado. Composable: el consumidor decide qué
 * números mostrar y dónde cortar con elipsis.
 */
const PaginationRoot = React.forwardRef<HTMLElement, PaginationProps>(
  ({ className, size = 'md', children, ...props }, ref) => (
    <SizeContext.Provider value={size}>
      <nav
        ref={ref}
        role="navigation"
        aria-label={props['aria-label'] ?? 'Paginación'}
        data-size={size}
        className={cn(
          'pagination flex flex-wrap items-center justify-between gap-3',
          className,
        )}
        {...props}
      >
        {children}
      </nav>
    </SizeContext.Provider>
  ),
);
PaginationRoot.displayName = 'Pagination';

/** Texto de contexto, p. ej. "Mostrando 1–10 de 120". */
export const PaginationSummary = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('pagination__summary text-sm text-muted-foreground', className)}
    {...props}
  />
));
PaginationSummary.displayName = 'Pagination.Summary';

export const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn('pagination__content flex items-center gap-1', className)}
    {...props}
  />
));
PaginationContent.displayName = 'Pagination.Content';

export const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn('pagination__item', className)} {...props} />
));
PaginationItem.displayName = 'Pagination.Item';

export interface PaginationLinkProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  isActive?: boolean;
  isDisabled?: boolean;
  onPress?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const linkBase =
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50';

/** Número de página. `isActive` marca la actual con `aria-current`. */
export const PaginationLink = React.forwardRef<
  HTMLButtonElement,
  PaginationLinkProps
>(({ className, isActive, isDisabled, onPress, children, ...props }, ref) => {
  const size = React.useContext(SizeContext);
  return (
    <button
      ref={ref}
      type="button"
      aria-current={isActive ? 'page' : undefined}
      disabled={isDisabled}
      data-active={isActive || undefined}
      onClick={onPress}
      className={cn(
        'pagination__link',
        linkBase,
        sizes[size],
        isActive
          ? 'bg-primary text-on-primary'
          : 'text-foreground hover:bg-muted',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
PaginationLink.displayName = 'Pagination.Link';

const Chevron = ({ left }: { left: boolean }) => (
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
    <path d={left ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);

function makeStepper(direction: 'previous' | 'next') {
  const isPrev = direction === 'previous';
  const Component = React.forwardRef<HTMLButtonElement, PaginationLinkProps>(
    ({ className, isDisabled, onPress, children, ...props }, ref) => {
      const size = React.useContext(SizeContext);
      return (
        <button
          ref={ref}
          type="button"
          disabled={isDisabled}
          aria-label={
            props['aria-label'] ?? (isPrev ? 'Página anterior' : 'Página siguiente')
          }
          onClick={onPress}
          className={cn(
            `pagination__${direction}`,
            linkBase,
            sizes[size],
            'gap-1 text-foreground hover:bg-muted',
            className,
          )}
          {...props}
        >
          {isPrev ? <Chevron left /> : null}
          {children}
          {isPrev ? null : <Chevron left={false} />}
        </button>
      );
    },
  );
  Component.displayName = `Pagination.${isPrev ? 'Previous' : 'Next'}`;
  return Component;
}

export const PaginationPrevious = makeStepper('previous');
export const PaginationNext = makeStepper('next');

/** Hueco entre rangos de páginas. Decorativo: se oculta al lector de pantalla. */
export const PaginationEllipsis = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const size = React.useContext(SizeContext);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pagination__ellipsis inline-flex items-center justify-center text-muted-foreground',
        sizes[size],
        className,
      )}
      {...props}
    >
      …
    </span>
  );
});
PaginationEllipsis.displayName = 'Pagination.Ellipsis';

type PaginationComponent = typeof PaginationRoot & {
  Root: typeof PaginationRoot;
  Summary: typeof PaginationSummary;
  Content: typeof PaginationContent;
  Item: typeof PaginationItem;
  Link: typeof PaginationLink;
  Previous: typeof PaginationPrevious;
  Next: typeof PaginationNext;
  Ellipsis: typeof PaginationEllipsis;
};

export const Pagination = Object.assign(PaginationRoot, {
  Root: PaginationRoot,
  Summary: PaginationSummary,
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  Next: PaginationNext,
  Ellipsis: PaginationEllipsis,
}) as PaginationComponent;
