# @ailu-ui/react — Empaquetado de la librería de componentes

Fecha: 2026-07-22
Estado: aprobado (diseño) — pendiente de plan de implementación

## Brainstorming / Alignment

### Objetivo del usuario (en mis palabras)
Publicar en npm todos los componentes UI que se muestran en el landing/showcase
(`src/components/ui/`) para poder reutilizarlos en otros proyectos, sin romper el
showcase actual. Ya hay un precedente probado: `@ailu-ui/data-table@0.1.0`,
publicado como paquete suelto con build tsup (ESM+CJS+.d.ts).

### Evidencia recogida del código
- Hay **19 componentes** en `src/components/ui/`: accordion, alert, avatar, badge,
  button, card, checkbox, data-table, dialog, dropdown-menu, input, progress,
  radio, select, switch, table, tabs, toast, tooltip.
- **Todos dependen únicamente de React + el helper `cn`** (`src/lib/utils.ts`,
  3 líneas). Ninguno importa `motion`/framer-motion ni librerías externas — eso
  vive en `src/components/showcase/`, no en `ui/`.
- **Solo `data-table` importa a otros componentes** (input, button, checkbox y las
  primitivas de table). El resto son autónomos → no hay grafo de dependencias
  complejo entre ellos.
- El proyecto usa **Tailwind v4** (`@tailwindcss/vite`, `tailwindcss ^4.1.0`).
  Los tokens de diseño se definen en `src/styles/theme.css` como variables CSS en
  `:root` / `[data-theme="dark"]` y se mapean a utilidades Tailwind con un bloque
  `@theme inline`. Los componentes usan clases con esos tokens (`bg-muted`,
  `text-muted-foreground`, `border-border`, `ring-ring`, `bg-destructive`, …).
- `@ailu-ui/data-table@0.1.0` ya está publicado y versionado (commit `58a1df0`).

### Constraints
- **Aditivo**: no romper ni refactorizar `src/components/ui/`, previews ni showcase.
- Publicar es público e irreversible → dry-run + audit antes de publicar; el publish
  final requiere OK explícito del usuario (y 2FA/OTP o token de su cuenta npm).
- Reglas de ownership del team y de higiene de commits (sin trailers de co-autoría,
  sin mención de herramientas).

### Alternativas evaluadas
1. **Un paquete unificado `@ailu-ui/react`** con los 19 componentes (exports
   nombrados desde un barrel, `sideEffects:false` + treeshake). *Elegida.*
   - Pro: un solo install/versionado, mínimo mantenimiento, sin resolver deps entre
     paquetes; dado que solo comparten `cn`, no hay razón para fragmentar.
   - Contra: el consumidor instala el paquete completo (mitigado por tree-shaking).
2. **Un paquete por componente** (`@ailu-ui/button`, … + `@ailu-ui/utils`): 20
   paquetes. Granular pero mucho versionado/publicación y resolución de deps entre
   ellos. Descartada por sobrecoste de mantenimiento sin beneficio claro.
3. **Híbrido** (core + sueltos): complejidad sin justificación. Descartada.

### Decisiones tomadas con el usuario
- **Arquitectura**: un paquete `@ailu-ui/react`.
- **data-table ya publicado**: incluir `DataTable` en `@ailu-ui/react` y **deprecar**
  `@ailu-ui/data-table` en npm apuntando al nuevo paquete.
- **Retirar la carpeta `packages/data-table/`** del repo (`git rm -r`): su código
  pasa a `packages/react/` y `@ailu-ui/react` queda como única fuente de verdad. La
  versión `@ailu-ui/data-table@0.1.0` ya publicada permanece en npm pero se deprecia.
- **Estilado**: entregar un **CSS de tokens** importable (`@ailu-ui/react/styles.css`)
  + documentación (mecanismo correcto para Tailwind v4, no un preset JS).

## Arquitectura

### Estructura en el repo (aditiva)
```
packages/
  data-table/          ← SE ELIMINA del repo (git rm); solo persiste 0.1.0 en npm (deprecado)
  react/               ← NUEVO paquete unificado @ailu-ui/react
    package.json
    tsup.config.ts
    tsconfig.json
    README.md
    src/
      cn.ts                    ← copia de src/lib/utils.ts
      theme.css                ← subset de tokens de src/styles/theme.css
      accordion.tsx … tooltip.tsx   ← los 19 componentes, imports relativos
      index.ts                 ← barrel: re-exporta todos los componentes + tipos
```
`src/components/ui/`, `src/lib/utils.ts` y el showcase **no se tocan** (solo se leen).

### Adaptación de los componentes (owner: `frontend`)
- Copiar los 19 archivos de `src/components/ui/` a `packages/react/src/`.
- Reemplazar todos los imports `@/lib/utils` → `./cn` y, en `data-table.tsx`, los
  `@/components/ui/{input,button,checkbox,table}` → `./input`, `./button`,
  `./checkbox`, `./table`. Verificar con grep: cero imports `@/` en el paquete.
- `index.ts` re-exporta cada componente con sus tipos públicos. Nombres de export
  idénticos a los actuales para consistencia con el showcase.

### Estilado — `theme.css` (owner: `frontend`)
- Contiene el subconjunto de `src/styles/theme.css` que necesitan los componentes:
  las variables `:root` (`--background`, `--foreground`, `--card(-foreground)`,
  `--muted(-foreground)`, `--border`, `--input`, `--ring`, `--radius`,
  `--secondary(-foreground)`, `--destructive(-foreground)`, `--success(-foreground)`,
  `--warning(-foreground)`, `--info(-foreground)`), su equivalente
  `[data-theme="dark"]`, el bloque `@theme inline` que los mapea a `--color-*`, y el
  `@custom-variant dark`. NO incluye tipografías del landing, gradientes ni utilidades
  de showcase.
- Se expone como `@ailu-ui/react/styles.css`. El consumidor lo importa desde su CSS
  de Tailwind (`@import "@ailu-ui/react/styles.css";`).

### Build (owner: `arquitecto`)
- `tsup`: entry `src/index.ts`, formats `['esm','cjs']`, `dts:true`,
  `external:['react','react-dom','react/jsx-runtime']`, `treeshake:true`,
  `sourcemap:true`, `clean:true`, `outExtension` para `.mjs`/`.cjs` (con
  `type:module`). Copiar `src/theme.css` a `dist/styles.css` (paso de build/publish).
- `package.json`: name `@ailu-ui/react`, version `0.1.0`, `private:false`,
  `type:module`, `publishConfig.access:public`, `main`/`module`/`types`, `exports`
  con `"."` (types/import/require) y `"./styles.css": "./dist/styles.css"`,
  `files:["dist"]`, `sideEffects:false`, `license` MIT, `repository`, peerDeps
  `react >=18` + `react-dom >=18`, devDeps (tsup, typescript, @types/react(-dom),
  react, react-dom), scripts `build` + `prepublishOnly`.
- `README.md`: instalación, setup de Tailwind v4 (import del `styles.css`), ejemplo
  de uso, lista de componentes, nota de peerDeps.

## Data flow (uso por el consumidor)
```
npm install @ailu-ui/react react react-dom
  └─ import { Button, Dialog, DataTable } from '@ailu-ui/react'
  └─ @import "@ailu-ui/react/styles.css"  (en el CSS de Tailwind del consumidor)
       └─ tokens (:root + @theme inline) → Tailwind genera bg-muted, etc.
```

## Manejo de errores / riesgos
- **Estilos ausentes**: si el consumidor no importa `styles.css` ni tiene Tailwind,
  los componentes renderizan sin estilo (no crashean). Documentado como requisito.
- **Fuente única de verdad**: se elimina `packages/data-table/` del repo, así el
  código de DataTable/`cn` no queda duplicado; `@ailu-ui/react` es el único paquete
  mantenido. La 0.1.0 publicada del suelto queda deprecada en npm (no se despublica).
- **Publish irreversible**: gate de dry-run + audit + OK explícito del usuario.
- **Scope/2FA**: usar la org `ailu-ui` y el token/OTP del usuario (mismo flujo que
  data-table).

## Testing / verificación
- `pruebas`: `npm pack` → instalar el tarball en un proyecto consumidor limpio
  (solo react/react-dom) → verificar que los 19 componentes se exportan (ESM y CJS),
  que los tipos resuelven (`tsc --noEmit`) y que un render SSR de una muestra no
  crashea. Confirmar que `@ailu-ui/react/styles.css` es resoluble.
- `seguridad`: `npm pack --dry-run` (solo `dist/` + package.json + README, sin
  secrets/src/config), `npm audit`, y publish tras OK del usuario; luego
  `npm deprecate @ailu-ui/data-table "moved to @ailu-ui/react"`.

## Fuera de alcance (YAGNI)
- No fragmentar en múltiples paquetes.
- No migrar el showcase para consumir el paquete (sigue usando `src/components/ui/`).
- No empaquetar componentes de `showcase/`, `previews/` ni `dia-gradient/`.
- No añadir tests unitarios nuevos más allá de la verificación de empaquetado.

## Reparto por rol
- `arquitecto` → `packages/react/{package.json,tsup.config.ts,tsconfig.json,README.md}`,
  exports map (incluye `./styles.css`), el build, y el `git rm -r packages/data-table/`.
- `frontend` → `packages/react/src/*` (19 componentes + `cn.ts` + `theme.css` +
  `index.ts`).
- `pruebas` → verificación en consumidor.
- `seguridad` → dry-run + audit + publish + deprecate.
