import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Invariantes de la librería que se comprueban sobre el código fuente.
 *
 * Cada una nace de un fallo que llegó a producirse: son las reglas que un
 * agente —o una persona con prisa— rompe sin darse cuenta, y que solo se
 * detectan cuando alguien abre la interfaz en el tema equivocado.
 */

const SRC = resolve(__dirname, '../../packages/react/src');

function sourceFiles(): { name: string; path: string; code: string }[] {
  const out: { name: string; path: string; code: string }[] = [];
  const walk = (dir: string) => {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const path = resolve(dir, item.name);
      if (item.isDirectory()) {
        walk(path);
        continue;
      }
      if (!item.name.endsWith('.tsx')) continue;
      out.push({ name: item.name, path, code: readFileSync(path, 'utf8') });
    }
  };
  walk(SRC);
  return out;
}

const files = sourceFiles();

describe('tokens de color', () => {
  /**
   * Un color literal no reacciona a `[data-theme="dark"]`. Así se rompió el
   * modo oscuro de Select, Input y DatePicker: `bg-white` daba fondo blanco
   * con texto casi blanco, y el texto escrito era invisible.
   */
  const FORBIDDEN = [
    // Colores absolutos de Tailwind sobre fondos y textos.
    /\b(?:bg|text|border)-(?:white|black)\b/,
    // Escalas numéricas: bg-gray-100, text-slate-900…
    /\b(?:bg|text|border)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/,
    // Hex sueltos dentro de className.
    /className=(?:"|'|\{`)[^"'`]*#[0-9a-fA-F]{3,8}\b/,
  ];

  // El thumb del Switch es blanco a propósito: es la pieza que se desliza
  // sobre el carril de color, no una superficie del tema.
  const ALLOWED = new Set(['switch.tsx']);

  for (const file of files) {
    if (ALLOWED.has(file.name)) continue;

    it(`${file.name} usa solo tokens del tema`, () => {
      const offenders = file.code
        .split('\n')
        .map((line, i) => ({ line, number: i + 1 }))
        .filter(({ line }) => FORBIDDEN.some((rule) => rule.test(line)))
        // Las utilidades de Tailwind sobre el propio color, como
        // `border-t-transparent`, no fijan un color de marca.
        .filter(({ line }) => !line.includes('transparent'));

      expect(
        offenders.map((o) => `L${o.number}: ${o.line.trim()}`),
        `Usa tokens (bg-card, text-foreground, border-border…) en vez de colores literales`,
      ).toEqual([]);
    });
  }
});

describe('composición de className', () => {
  /**
   * Si `className` no se extrae de las props, el `{...props}` posterior
   * sobrescribe el del componente y borra sus clases internas. Pasó en
   * AbbreviateNumber: perdía su clase BEM y todo su estilo base.
   */
  for (const file of files) {
    /*
     * Se acota al patrón exacto del fallo: un `className` literal, que es
     * absoluto y no compone, junto a un spread de props. Con `cn(…)` el autor
     * está componiendo a propósito, y un componente que solo reenvía props a
     * otro (StatusTag → Chip) debe dejar pasar el className intacto.
     */
    const literalClassName = /className="[^"]+"/.test(file.code);
    const spreadsProps = /\{\.\.\.props\}/.test(file.code);
    if (!spreadsProps || !literalClassName) continue;

    it(`${file.name} extrae className antes de propagar props`, () => {
      // Basta con que aparezca en algún destructuring de parámetros.
      const destructured = /\{[^}]*\bclassName\b[^}]*\}\s*(?::|,|\))/s.test(file.code);
      expect(
        destructured,
        `${file.name} hace spread de props sin extraer className: el consumidor ` +
          `borraría las clases internas del componente`,
      ).toBe(true);
    });
  }
});

describe('accesibilidad', () => {
  /**
   * Un control sin texto visible necesita nombre accesible. El patrón habitual
   * es un botón que solo contiene un SVG.
   */
  const ICON_ONLY_BUTTON =
    /<button(?![^>]*aria-label)(?![^>]*aria-labelledby)(?![^>]*\{\.\.\.props\})[^>]*>\s*(?:\{)?<svg/s;

  for (const file of files) {
    it(`${file.name} nombra sus botones de solo icono`, () => {
      expect(
        ICON_ONLY_BUTTON.test(file.code),
        `Hay un <button> que solo contiene un <svg> y no declara aria-label`,
      ).toBe(false);
    });
  }
});

describe('catálogo', () => {
  it('el registry documenta todos los componentes exportados', async () => {
    const index = readFileSync(resolve(SRC, 'index.ts'), 'utf8');
    const modules = [...index.matchAll(/export \* from '\.\/([^']+)'/g)].map(
      (m) => m[1] as string,
    );

    // Todo fichero .tsx debe estar exportado: si no, el componente existe pero
    // nadie puede importarlo, y el catálogo lo anunciaría en falso.
    const missing = files
      .map((f) => f.path.replace(`${SRC}/`, '').replace(/\.tsx$/, ''))
      .filter((slug) => !modules.includes(slug))
      // `loaders/loaders` se reexporta desde `loaders/index.ts`.
      .filter((slug) => !modules.includes(slug.split('/')[0] as string));

    expect(missing, 'Componentes sin exportar desde index.ts').toEqual([]);
  });
});
