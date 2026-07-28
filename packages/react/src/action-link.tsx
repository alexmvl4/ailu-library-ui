import * as React from 'react';
import { cn } from './cn';

export interface ActionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Abre en una pestaña nueva y añade el icono de enlace externo. */
  isExternal?: boolean;
  /** Icono al final del enlace. Con `isExternal` se pone uno por defecto. */
  endIcon?: React.ReactNode;
  /** Subrayado permanente en vez de solo al pasar el cursor. */
  underline?: 'hover' | 'always' | 'none';
  /** Hereda el color del texto en vez de usar el acento. */
  isMuted?: boolean;
}

const ExternalIcon = (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
  </svg>
);

/**
 * Enlace de acción dentro del contenido.
 *
 * Con `isExternal` añade `rel="noopener noreferrer"` además de `target`: sin
 * `noopener`, la página destino puede manipular la de origen vía `window.opener`.
 */
export const ActionLink = React.forwardRef<HTMLAnchorElement, ActionLinkProps>(
  (
    {
      className,
      isExternal = false,
      endIcon,
      underline = 'hover',
      isMuted = false,
      children,
      target,
      rel,
      ...props
    },
    ref,
  ) => (
    <a
      ref={ref}
      target={target ?? (isExternal ? '_blank' : undefined)}
      rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      className={cn(
        'action-link inline-flex items-center gap-1 rounded-sm transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        isMuted
          ? 'text-muted-foreground hover:text-foreground'
          : 'text-primary hover:text-primary-deep',
        underline === 'always' && 'underline underline-offset-2',
        underline === 'hover' && 'hover:underline hover:underline-offset-2',
        className,
      )}
      {...props}
    >
      {children}
      {endIcon ?? (isExternal ? ExternalIcon : null)}
      {isExternal ? <span className="sr-only">(se abre en una pestaña nueva)</span> : null}
    </a>
  ),
);
ActionLink.displayName = 'ActionLink';
