/**
 * Atributos `data-*` que los componentes exponen para reflejar su estado.
 * React los acepta en runtime, pero los tipos de JSX no los declaran, así que
 * se añaden explícitamente a los objetos de props tipados.
 */
export type DataAttributes = {
  [key: `data-${string}`]: string | number | boolean | undefined;
};
