import * as React from 'react';

export type Authority = string;

export interface AuthorityCheckProps {
  /** Permisos que tiene el usuario. */
  userAuthority?: readonly Authority[];
  /** Permisos exigidos. Vacío o ausente deja pasar. */
  authority?: readonly Authority[];
  /** Exige **todos** los permisos en vez de al menos uno. */
  requireAll?: boolean;
  /** Contenido alternativo cuando no hay permiso. */
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

/** Comprueba si `userAuthority` satisface `authority`. */
export function hasAuthority(
  userAuthority: readonly Authority[] = [],
  authority: readonly Authority[] = [],
  requireAll = false,
): boolean {
  // Sin permisos exigidos el recurso es público: exigir la lista vacía
  // bloquearía todo por defecto, que es justo lo contrario de lo esperado.
  if (authority.length === 0) return true;
  if (userAuthority.length === 0) return false;
  return requireAll
    ? authority.every((a) => userAuthority.includes(a))
    : authority.some((a) => userAuthority.includes(a));
}

/**
 * Renderiza sus hijos solo si el usuario tiene los permisos necesarios.
 *
 * Es un filtro de interfaz, no de seguridad: quien controle el cliente puede
 * saltárselo. La autorización real siempre va en el servidor.
 */
export function AuthorityCheck({
  userAuthority = [],
  authority = [],
  requireAll = false,
  fallback = null,
  children,
}: AuthorityCheckProps) {
  const allowed = hasAuthority(userAuthority, authority, requireAll);
  return <>{allowed ? children : fallback}</>;
}
