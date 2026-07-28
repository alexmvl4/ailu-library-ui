/**
 * Genera el catálogo legible por máquina (`llms.txt`) a partir del registry
 * del showcase, que ya es la única fuente de verdad de descripciones, props y
 * ejemplos.
 *
 * Se deriva en vez de escribirse a mano para que no pueda desincronizarse: si
 * un componente cambia de props y no actualiza el registry, el fallo aparece en
 * la galería, que es visible, en lugar de quedar enterrado en un .txt.
 *
 * Salidas:
 *   packages/react/dist/llms.txt  → viaja dentro del paquete npm
 *   public/llms.txt               → servido por el showcase en /llms.txt
 */
import { build } from 'esbuild';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = resolve(root, 'node_modules/.cache/llms-registry.mjs');

/**
 * Sustituye los componentes de preview por stubs.
 *
 * El catálogo solo necesita los datos del registry —descripciones, props y
 * código de ejemplo—, nunca renderiza nada. Sin esto el bundle arrastraría
 * `lucide-react` y `react-icons`, que se publican en CommonJS y hacen
 * `require("react")`, ilegal dentro del módulo ESM que generamos.
 */
const stubPreviews = {
  name: 'stub-previews',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /^@\/components\/previews\// }, (args) => ({
      path: args.path,
      namespace: 'stub',
    }));
    pluginBuild.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
      // CommonJS con Proxy: satisface cualquier named import sin tener que
      // saber de antemano qué exporta cada fichero de preview.
      contents:
        'const Stub = () => null;\nmodule.exports = new Proxy({}, { get: () => Stub });\n',
      loader: 'js',
    }));
  },
};

/** Transpila el registry y lo ejecuta para leer sus datos. */
async function loadRegistry() {
  await mkdir(dirname(tmp), { recursive: true });
  await build({
    entryPoints: [resolve(root, 'src/registry/components.ts')],
    outfile: tmp,
    bundle: true,
    format: 'esm',
    platform: 'node',
    jsx: 'automatic',
    logLevel: 'silent',
    alias: { '@': resolve(root, 'src') },
    plugins: [stubPreviews],
    external: ['react', 'react-dom', 'react/jsx-runtime'],
  });
  const mod = await import(`${pathToFileURL(tmp).href}?t=${Date.now()}`);
  return mod;
}

/**
 * Escapa las barras verticales: las uniones de TypeScript (`'sm' | 'md'`)
 * partirían la celda de la tabla en dos.
 */
const cell = (value) => String(value).replaceAll('|', '\\|');

/** Tabla markdown de props, o nota si el componente no las documenta. */
function propsTable(props) {
  if (!props?.length) return '_Sin props documentadas en el registry._\n';
  const rows = props.map(
    (p) =>
      `| \`${cell(p.name)}\` | \`${cell(p.type)}\` | \`${cell(p.default)}\` | ${cell(p.description)} |`,
  );
  return [
    '| Prop | Tipo | Por defecto | Descripción |',
    '| --- | --- | --- | --- |',
    ...rows,
  ].join('\n');
}

function renderEntry(entry, { categoryLabels, componentDescriptions }) {
  const description = componentDescriptions?.[entry.slug] ?? '';
  const out = [
    `<page url="/components/${entry.slug}">`,
    `# ${entry.name}`,
    '',
    `**Categoría**: ${categoryLabels?.[entry.category] ?? entry.category}`,
    `**Slug**: ${entry.slug}`,
    description ? `> ${description}` : null,
    '',
    '## Import',
    '',
    '```tsx',
    `import { ${entry.name} } from "@ailu-ui/react";`,
    '```',
    '',
    '## Uso',
    '',
    '```tsx',
    entry.code,
    '```',
    '',
  ].filter((line) => line !== null);

  if (entry.output) {
    out.push('## Notas', '', entry.output, '');
  }

  out.push('## Props', '', propsTable(entry.props), '');

  if (entry.slots?.length) {
    out.push(
      '## Slots',
      '',
      '| Slot | Tipo | Salida | Por defecto |',
      '| --- | --- | --- | --- |',
      ...entry.slots.map(
        (s) =>
          `| \`${cell(s.name)}\` | \`${cell(s.type)}\` | ${cell(s.output)} | \`${cell(s.default)}\` |`,
      ),
      '',
    );
  }

  if (entry.examples?.length) {
    out.push('## Ejemplos', '');
    for (const example of entry.examples) {
      out.push(
        `### ${example.title}`,
        '',
        example.description ?? null,
        example.description ? '' : null,
        '```tsx',
        example.code,
        '```',
        '',
      );
    }
  }

  out.push('</page>', '');
  return out.filter((line) => line !== null).join('\n');
}

async function main() {
  const { registry, categoryLabels, componentDescriptions } = await loadRegistry();

  if (!Array.isArray(registry) || registry.length === 0) {
    throw new Error('El registry salió vacío: revisa src/registry/components.ts');
  }

  const version = JSON.parse(
    await import('node:fs/promises').then((fs) =>
      fs.readFile(resolve(root, 'packages/react/package.json'), 'utf8'),
    ),
  ).version;

  const byCategory = new Map();
  for (const entry of registry) {
    const list = byCategory.get(entry.category) ?? [];
    list.push(entry);
    byCategory.set(entry.category, list);
  }

  const index = [...byCategory.entries()]
    .map(
      ([category, entries]) =>
        `- **${categoryLabels?.[category] ?? category}**: ${entries
          .map((e) => e.name)
          .join(', ')}`,
    )
    .join('\n');

  const header = [
    '# @ailu-ui/react',
    '',
    `Versión ${version} · ${registry.length} componentes.`,
    '',
    'Componentes React accesibles y componibles, con Tailwind v4 y tokens de',
    'tema. Sin dependencias de runtime.',
    '',
    '## Instalación',
    '',
    '```bash',
    'npm install @ailu-ui/react',
    '```',
    '',
    'Los estilos se importan una vez en la raíz de la aplicación:',
    '',
    '```tsx',
    'import "@ailu-ui/react/styles.css";',
    '```',
    '',
    '## Convenciones de la API',
    '',
    '- Los booleanos de estado usan el prefijo `is`: `isDisabled`, `isInvalid`,',
    '  `isLoading`, `isPending`, `isSelected`.',
    '- El cambio de valor se notifica con `onValueChange`; la selección de una',
    '  opción concreta, con `onSelect`; la apertura de un overlay, con',
    '  `onOpenChange`.',
    '- `onPress` es el handler de pulsación de los componentes interactivos, y',
    '  convive con el `onClick` nativo.',
    '- Las fechas y horas viajan como cadenas ISO: `YYYY-MM-DD` y `HH:mm`.',
    '- Los colores semánticos son `default`, `accent`, `success`, `warning` y',
    '  `danger`. Nunca se hardcodean colores: todo sale de los tokens del tema.',
    '',
    '## Índice',
    '',
    index,
    '',
    '---',
    '',
  ].join('\n');

  const body = registry
    .map((entry) => renderEntry(entry, { categoryLabels, componentDescriptions }))
    .join('\n');

  const content = `${header}${body}`;

  const targets = [
    resolve(root, 'packages/react/dist/llms.txt'),
    resolve(root, 'public/llms.txt'),
  ];

  for (const target of targets) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content, 'utf8');
  }

  await rm(tmp, { force: true });

  const kb = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1);
  console.log(
    `llms.txt generado: ${registry.length} componentes, ${kb} kB\n` +
      targets.map((t) => `  → ${t.replace(`${root}/`, '')}`).join('\n'),
  );
}

main().catch((error) => {
  console.error('Fallo generando llms.txt:', error);
  process.exit(1);
});
