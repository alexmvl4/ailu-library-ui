# @ailu-ui/react Packaging — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar los 19 componentes de `src/components/ui/` como un único paquete npm `@ailu-ui/react` (Tailwind v4), sin romper el showcase, y deprecar el `@ailu-ui/data-table` suelto.

**Architecture:** Nuevo paquete aislado en `packages/react/` con build tsup (ESM+CJS+.d.ts) + un `theme.css` de tokens importable. Los componentes se copian de `src/components/ui/` con imports relativos; el showcase queda intacto. Se elimina `packages/data-table/` del repo (fuente única) y la 0.1.0 publicada se deprecia en npm.

**Tech Stack:** React 18, TypeScript, tsup, Tailwind v4, npm (scope org `ailu-ui`).

**Ownership (roles del team):**
- `arquitecto` → package.json, tsconfig.json, tsup.config.ts, README, build, `git rm` data-table, commit final.
- `frontend` → `packages/react/src/*` (19 componentes + cn.ts + theme.css + index.ts).
- `pruebas` → verificación en proyecto consumidor.
- `seguridad` → dry-run + audit + publish + deprecate.

**Referencia:** `packages/data-table/` es el precedente que ya funcionó (mismo tsup/exports/outExtension). Reutilizar su patrón.

---

## Task 1: Scaffold del código fuente del paquete (owner: `frontend`)

**Files:**
- Create: `packages/react/src/cn.ts`
- Create: `packages/react/src/{accordion,alert,avatar,badge,button,card,checkbox,data-table,dialog,dropdown-menu,input,progress,radio,select,switch,table,tabs,toast,tooltip}.tsx` (19)
- Create: `packages/react/src/theme.css`
- Create: `packages/react/src/index.ts`
- Read-only source: `src/components/ui/*.tsx`, `src/lib/utils.ts`, `src/styles/theme.css`

- [ ] **Step 1: cn.ts** — copiar `src/lib/utils.ts` tal cual a `packages/react/src/cn.ts` (exporta `cn`).

- [ ] **Step 2: Copiar los 19 componentes** — copiar cada archivo de `src/components/ui/<x>.tsx` a `packages/react/src/<x>.tsx`, reemplazando SOLO los imports con alias por relativos:
  - `from '@/lib/utils'` → `from './cn'` (en los 19)
  - En `data-table.tsx` además: `from '@/components/ui/table'` → `from './table'`, `.../input` → `./input`, `.../button` → `./button`, `.../checkbox` → `./checkbox`
  - No cambiar nada más (lógica, tipos, nombres de export idénticos).

- [ ] **Step 3: Verificar cero imports `@/`** — Run: `grep -rn "@/" packages/react/src/` → Expected: sin resultados (exit 1 / vacío).

- [ ] **Step 4: theme.css** — crear `packages/react/src/theme.css` con el subconjunto de tokens de `src/styles/theme.css` que usan los componentes (colores + radius + variante dark + mapeo `@theme inline`). Contenido:

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root {
  --primary: #465FFF;
  --background: #ffffff;
  --foreground: #111827;
  --card: #ffffff;
  --card-foreground: #111827;
  --muted: #f6f7f9;
  --muted-foreground: #6b7280;
  --border: #e8eaed;
  --input: #e8eaed;
  --ring: var(--primary);
  --secondary: #f6f7f9;
  --secondary-foreground: #111827;
  --destructive: #ef4444;
  --destructive-foreground: #ffffff;
  --success: #16a34a;
  --success-foreground: #ffffff;
  --warning: #f59e0b;
  --warning-foreground: #111827;
  --info: #0ea5e9;
  --info-foreground: #ffffff;
  --radius: 0.5rem;
}

[data-theme="dark"] {
  --background: #0b0b0d;
  --foreground: #ededf0;
  --card: #131316;
  --card-foreground: #ededf0;
  --muted: #1a1a1e;
  --muted-foreground: #9a9aa2;
  --border: #26262b;
  --input: #26262b;
  --secondary: #1a1a1e;
  --secondary-foreground: #ededf0;
  --warning-foreground: #111827;
}

@theme inline {
  --color-primary: var(--primary);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --radius-DEFAULT: var(--radius);
}
```
  Antes de finalizar, `grep -rhoE "(bg|text|border|ring|fill|stroke)-(background|foreground|card|muted|border|input|ring|secondary|destructive|success|warning|info)[a-z-]*"` sobre `packages/react/src/*.tsx` y confirmar que cada token usado tiene su `--color-*` en `@theme inline`; añadir el que falte. NO incluir fuentes (Clash/Satoshi), gradientes ni utilidades de showcase.

- [ ] **Step 5: index.ts (barrel)** — re-exportar los 19 (sin colisiones verificadas):

```ts
export * from './accordion';
export * from './alert';
export * from './avatar';
export * from './badge';
export * from './button';
export * from './card';
export * from './checkbox';
export * from './data-table';
export * from './dialog';
export * from './dropdown-menu';
export * from './input';
export * from './progress';
export * from './radio';
export * from './select';
export * from './switch';
export * from './table';
export * from './tabs';
export * from './toast';
export * from './tooltip';
```

- [ ] **Step 6: Reportar a `main`** — archivos creados, resultado del grep de imports `@/` (debe ser vacío), y del grep de tokens. NO commitear.

---

## Task 2: Configuración de build y package.json (owner: `arquitecto`)

**Files:**
- Create: `packages/react/package.json`
- Create: `packages/react/tsconfig.json`
- Create: `packages/react/tsup.config.ts`
- Create: `packages/react/README.md`
- Create: `packages/react/.gitignore`
- Reference: `packages/data-table/*` (mismo patrón probado)

- [ ] **Step 1: package.json** — contenido:

```json
{
  "name": "@ailu-ui/react",
  "version": "0.1.0",
  "description": "Accessible, composable React UI components (Tailwind v4)",
  "type": "module",
  "private": false,
  "publishConfig": { "access": "public" },
  "license": "MIT",
  "author": "Ailu",
  "repository": {
    "type": "git",
    "url": "https://github.com/ailu/ui-showcase",
    "directory": "packages/react"
  },
  "main": "./dist/index.cjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./styles.css": "./dist/styles.css"
  },
  "files": ["dist"],
  "sideEffects": ["**/*.css"],
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tsup": "^8.0.0",
    "typescript": "^5.7.0"
  },
  "scripts": {
    "build": "tsup",
    "prepublishOnly": "npm run build"
  }
}
```

- [ ] **Step 2: tsconfig.json** — propio de la lib (NO extiende el de Astro):

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "declaration": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"]
  },
  "include": ["src"]
}
```

- [ ] **Step 3: tsup.config.ts** — copia `theme.css` a `dist/styles.css` vía `onSuccess` (o `publicDir`/`loader`). Contenido:

```ts
import { defineConfig } from 'tsup';
import { copyFileSync } from 'node:fs';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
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
```

- [ ] **Step 4: .gitignore** — `packages/react/.gitignore`:

```
node_modules/
dist/
*.tgz
```

- [ ] **Step 5: README.md** — instalación, setup Tailwind v4 y uso:

```md
# @ailu-ui/react

Componentes React accesibles y componibles, estilados con Tailwind v4.

## Instalación
    npm install @ailu-ui/react react react-dom

## Setup (Tailwind v4)
En tu CSS de Tailwind:
    @import "tailwindcss";
    @import "@ailu-ui/react/styles.css";

## Uso
    import { Button, Dialog, DataTable } from '@ailu-ui/react';

Requiere Tailwind v4 en el proyecto consumidor. Modo oscuro vía `data-theme="dark"`.

## Componentes
Accordion, Alert, Avatar, Badge, Button, Card, Checkbox, DataTable, Dialog,
DropdownMenu, Input, Progress, Radio, Select, Switch, Table, Tabs, Toast, Tooltip.
```

- [ ] **Step 6: Reportar a `main`** — archivos creados, sin build todavía. Coordinar con `frontend`: el build espera a que `src/` exista (Task 1).

---

## Task 3: Build y verificación de dist (owner: `arquitecto`, tras Task 1 y 2)

**Files:** `packages/react/` (genera `dist/`)

- [ ] **Step 1: Instalar deps** — Run (dentro de `packages/react/`): `npm install` → node_modules aislado.

- [ ] **Step 2: Build** — Run: `npm run build` (síncrono). Expected: sin errores; genera `dist/`.

- [ ] **Step 3: Verificar dist** — Run: `ls dist/`. Expected: `index.mjs`, `index.cjs`, `index.d.ts`, `index.d.cts`, `styles.css` (+ sourcemaps).

- [ ] **Step 4: Typecheck** — Run: `npx tsc --noEmit`. Expected: exit 0.

- [ ] **Step 5: Reportar a `main`** — listado de `dist/`, estado build/typecheck.

---

## Task 4: Verificación en proyecto consumidor (owner: `pruebas`, tras Task 3)

**Files:** dir consumidor temporal fuera del repo (OS temp o `.cbteams/consumer-react/`)

- [ ] **Step 1: Pack** — Run (en `packages/react/`): `npm pack` → `ailu-ui-react-0.1.0.tgz`.

- [ ] **Step 2: Proyecto consumidor** — `npm init -y` en dir temporal; `npm install react@18 react-dom@18 @types/react @types/react-dom typescript` + `npm install <ruta>/ailu-ui-react-0.1.0.tgz`.

- [ ] **Step 3: Contenido instalado** — confirmar que `node_modules/@ailu-ui/react/` tiene solo `dist/` + package.json + README (nada de src/config).

- [ ] **Step 4: Tipos** — crear `test.tsx` que importe varios (`Button`, `DataTable`, `DataTableColumn`, `Dialog`, `Tabs`), usar JSX; Run: `npx tsc --noEmit` (jsx react-jsx) → Expected exit 0.

- [ ] **Step 5: Exports ESM y CJS** — `node --input-type=module -e "import('@ailu-ui/react').then(m=>console.log(Object.keys(m).length, Object.keys(m)))"` y un require CJS; Expected: incluye Button, DataTable, Dialog, Accordion, Toast… (todos los 19 grupos). Confirmar `require.resolve('@ailu-ui/react/styles.css')` resuelve.

- [ ] **Step 6: Render SSR** — `renderToStaticMarkup` de un `<Button>` y un `<DataTable>` mínimos → no crashea (sin estilos es esperado).

- [ ] **Step 7: Reportar a `main`** — números reales: exports count, tsc exit, contenido node_modules, render OK. Limpiar dir temporal.

---

## Task 5: Auditoría pre-publish (owner: `seguridad`, tras Task 3)

**Files:** `packages/react/`

- [ ] **Step 1: Dry-run** — Run: `npm pack --dry-run`. Expected: solo `dist/` (index.* + styles.css + maps) + package.json + README. Sin src/, node_modules/, config, secrets.

- [ ] **Step 2: Audit** — Run: `npm audit`. Reportar conteo por severidad.

- [ ] **Step 3: Secrets scan** — confirmar que no hay tokens/.npmrc/credenciales en dist/ ni package.json.

- [ ] **Step 4: Access + whoami** — confirmar `publishConfig.access: public` y `npm whoami` (usuario). NO exponer token.

- [ ] **Step 5: Reportar a `main`** — dry-run limpio sí/no, audit, whoami, access. NO publicar aún.

---

## Task 6: Publish + deprecate (owner: `seguridad`, tras Task 4 + 5 + OK del usuario)

**Files:** ninguno (acción sobre el registry)

- [ ] **Step 1: Esperar OK del leader/usuario** — publish es irreversible; requiere confirmación explícita del usuario en el turno (y OTP/token de su cuenta).

- [ ] **Step 2: Publish** — Run (en `packages/react/`): `npm publish --access public` (con OTP si aplica). Capturar resultado real.

- [ ] **Step 3: Verificar** — Run: `npm view @ailu-ui/react version` → `0.1.0`.

- [ ] **Step 4: Deprecate del suelto** — Run: `npm deprecate @ailu-ui/data-table "Reemplazado por @ailu-ui/react"`. (Requiere OTP/token igual que publish.)

- [ ] **Step 5: Reportar a `main`** — publish result, npm view, deprecate result.

---

## Task 7: Eliminar data-table del repo y commit (owner: `arquitecto`, con permiso explícito del usuario)

**Files:**
- Delete: `packages/data-table/` (del árbol de git)
- Modify: `.gitignore` raíz (ya tiene `.cbteams/`)

- [ ] **Step 1: git rm** — Run: `git rm -r packages/data-table`.

- [ ] **Step 2: Stage del paquete nuevo** — `git add packages/react docs/superpowers`. Confirmar con `git status` que NO entran `node_modules/`, `dist/`, `.tgz`, `.cbteams/`.

- [ ] **Step 3: Commit** — mensaje (sin trailers de co-autoría, sin mención de herramientas/proceso):

```
feat(react): empaqueta @ailu-ui/react con los 19 componentes UI

Nuevo paquete unificado en packages/react (tsup ESM+CJS+.d.ts, theme.css
importable, peerDeps react/react-dom). Retira el paquete data-table suelto en
favor del unificado. Añade spec y plan de empaquetado en docs/superpowers.
```

- [ ] **Step 4: Push** — Run: `git push` a `origin main` (solo con permiso explícito del usuario). Sin `--force`.

- [ ] **Step 5: Reportar a `main`** — hash del commit, archivos, push status.

---

## Notas de ejecución (leader)
- Serializar por dependencia: Task 1 y 2 en paralelo (archivos distintos) → Task 3 → Task 4 y 5 en paralelo → gate de usuario → Task 6 → Task 7 (commit/push, solo con permiso).
- Un solo editor por archivo. `frontend` y `arquitecto` no comparten archivos.
- Publish y deprecate requieren OK explícito del usuario + su 2FA/token.
