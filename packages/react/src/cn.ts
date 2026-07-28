/**
 * Une clases ignorando valores falsy. Acepta cualquier valor para que
 * expresiones como `startContent && 'pl-9'` (donde startContent es ReactNode)
 * no rompan los tipos; sólo se conservan las cadenas no vacías.
 */
export function cn(...classes: unknown[]): string {
  return classes
    .filter((value): value is string => typeof value === 'string' && value !== '')
    .join(' ');
}
