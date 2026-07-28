import * as React from 'react';
import { cn } from './cn';

export type ContainerWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  /** Ancho máximo del contenido. */
  width?: ContainerWidth;
  /** Padding horizontal responsivo. */
  gutter?: boolean;
  /** Elemento renderizado. Útil para `main`, `section`… */
  as?: 'div' | 'main' | 'section' | 'article';
}

const widths: Record<ContainerWidth, string> = {
  sm: 'container--sm max-w-3xl',
  md: 'container--md max-w-5xl',
  lg: 'container--lg max-w-7xl',
  xl: 'container--xl max-w-[96rem]',
  full: 'container--full max-w-none',
};

/** Centra el contenido con un ancho máximo y márgenes laterales coherentes. */
export const Container = React.forwardRef<HTMLElement, ContainerProps>(
  ({ className, width = 'lg', gutter = true, as = 'div', children, ...props }, ref) => {
    const Component = as as React.ElementType;
    return (
      <Component
        ref={ref}
        className={cn(
          'container mx-auto w-full',
          widths[width],
          gutter && 'px-4 sm:px-6 lg:px-8',
          className,
        )}
        {...props}
      >
        {children}
      </Component>
    );
  },
);
Container.displayName = 'Container';
