import type { ComponentType } from 'react';

/**
 * Renders "sin estilos": el marcado HTML nativo que representa cada componente,
 * sin ninguna clase del design system. Muestra el elemento tal cual lo pinta el
 * navegador por defecto, para ver la base semántica antes de aplicar estilos.
 */
export const minimalPreviews: Record<string, ComponentType> = {
  button: () => <button type="button">Default</button>,
  input: () => <input placeholder="Texto" />,
  'input-group': () => (
    <span>
      <span>@</span>
      <input placeholder="usuario" />
    </span>
  ),
  checkbox: () => (
    <label>
      <input type="checkbox" /> Opción
    </label>
  ),
  radio: () => (
    <label>
      <input type="radio" name="min-radio" /> Opción
    </label>
  ),
  switch: () => (
    <label>
      <input type="checkbox" role="switch" /> Interruptor
    </label>
  ),
  select: () => (
    <select aria-label="Opciones">
      <option value="a">Opción A</option>
      <option value="b">Opción B</option>
    </select>
  ),
  'date-picker': () => <input type="date" aria-label="Fecha" />,
  card: () => (
    <div>
      <h3>Título</h3>
      <p>Contenido de la tarjeta.</p>
    </div>
  ),
  badge: () => <span>Nuevo</span>,
  avatar: () => <span aria-label="Ana">AN</span>,
  accordion: () => (
    <details>
      <summary>Pregunta</summary>
      <p>Respuesta.</p>
    </details>
  ),
  table: () => (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Ana</td>
        </tr>
      </tbody>
    </table>
  ),
  'data-table': () => (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Ana</td>
        </tr>
      </tbody>
    </table>
  ),
  tabs: () => (
    <div>
      <div role="tablist">
        <button type="button" role="tab" aria-selected="true">
          Uno
        </button>
        <button type="button" role="tab" aria-selected="false">
          Dos
        </button>
      </div>
      <div role="tabpanel">Contenido uno</div>
    </div>
  ),
  'dropdown-menu': () => (
    <details>
      <summary>Abrir</summary>
      <menu>
        <li>Editar</li>
      </menu>
    </details>
  ),
  alert: () => (
    <div role="alert">
      <strong>Atención</strong>
      <p>Revisa los datos.</p>
    </div>
  ),
  toast: () => (
    <div role="status">
      <strong>Guardado</strong>
    </div>
  ),
  progress: () => <progress value={60} max={100} />,
  dialog: () => (
    <div role="dialog" aria-label="Título">
      <h3>Título</h3>
    </div>
  ),
  tooltip: () => (
    <button type="button" title="Más información">
      Hover
    </button>
  ),
};
