import { defineConfig } from 'tsup';
import { copyFileSync, readdirSync } from 'node:fs';

/**
 * Un punto de entrada por componente, además del barril `index`.
 *
 * Sin esto todos los tipos acaban en un único `index.d.ts` de ~120 kB: quien
 * solo necesita las props de `Button` —una herramienta de IA, o el editor al
 * autocompletar— carga los 192 exports. Con entradas separadas cada componente
 * resuelve su propio `.d.ts` de unos pocos kB.
 */
function componentEntries(): Record<string, string> {
  const entries: Record<string, string> = { index: 'src/index.ts' };

  const walk = (dir: string, prefix = '') => {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      if (item.isDirectory()) {
        walk(`${dir}/${item.name}`, `${prefix}${item.name}/`);
        continue;
      }
      if (!item.name.endsWith('.tsx')) continue;
      entries[`${prefix}${item.name.replace(/\.tsx$/, '')}`] = `${dir}/${item.name}`;
    }
  };
  walk('src');

  return entries;
}

export default defineConfig({
  entry: componentEntries(),
  format: ['esm', 'cjs'],
  dts: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // `splitting` extrae a chunks compartidos lo que usan varias entradas (cn,
  // primitivas reutilizadas) en vez de duplicarlo en cada fichero.
  splitting: true,
  treeshake: true,
  sourcemap: true,
  clean: true,
  outExtension({ format }) {
    return { js: format === 'esm' ? '.mjs' : '.cjs' };
  },
  onSuccess: async () => {
    copyFileSync('src/theme.css', 'dist/styles.css');
  },
});
