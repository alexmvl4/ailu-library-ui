# Cómo agregar un componente al showcase

Patrón fijado por el componente de muestra **Button**. Replicar exactamente por
cada uno de los ~18 componentes del catálogo.

## Reglas de color

- El acento sale de la variable `--primary` (con `--ecme-primary*` derivadas).
  Nunca hardcodear hex en el componente. Usar clases Tailwind mapeadas a tokens:
  `bg-primary`, `text-on-primary`, `bg-primary-deep`, `bg-secondary`,
  `bg-destructive`, `text-muted-foreground`, `border-border`, etc.
- Tokens disponibles: ver `src/styles/theme.css` (bloque `@theme inline`).
  Si falta un token, agregarlo ahí derivado de la marca; no inventar inline.

## Pasos por componente (ejemplo: Button)

### 1. El componente React puro

Archivo: `src/components/ui/<slug>.tsx` (ej. `src/components/ui/button.tsx`).

- React + Tailwind, estilo shadcn: `forwardRef`, props tipadas, variantes/sizes
  como records `Record<Variant, string>`.
- Sin lógica del showcase. Componente consumible puro.
- Import de utilidad: `import { cn } from '@/lib/utils';`.

### 2. El preview interactivo

Archivo: `src/components/previews/<Name>Preview.tsx`
(ej. `src/components/previews/ButtonPreview.tsx`).

- Componente React sin props que renderiza el componente con todas sus variantes
  principales. Es lo que se ve en la pestaña **Preview**.

### 3. Registrar en el registry

Archivo: `src/registry/components.ts`. Agregar un objeto al array `registry`:

```ts
{
  slug: 'button',            // único, kebab-case, = nombre de archivo en ui/
  name: 'Button',            // visible en la galería
  category: 'inputs',        // ComponentCategory
  preview: ButtonPreview,    // import del preview (referencia, no string)
  code: `import { Button } from "@/components/ui/button";
...`,                        // snippet mostrado + copiable (template string)
}
```

- Importar el preview arriba: `import { ButtonPreview } from '@/components/previews/ButtonPreview';`.
- El `code` es el snippet que ve/copia el usuario: import como si consumiera la
  librería (`@/components/ui/<slug>`) + uso realista. Mantenerlo en sync con lo
  que muestra el preview.

## Qué NO tocar

- `ShowcaseGallery.tsx`, `ComponentPreview.tsx`, `CodeBlock.tsx`,
  `BrandProvider.tsx`: infraestructura ya cableada. La galería itera `registry`
  automáticamente, así que basta con registrar el nuevo entry.
- `theme.css`: solo agregar tokens nuevos si un componente los necesita.

## Verificación

`npm run build` debe compilar sin errores antes de dar por hecho un componente.
