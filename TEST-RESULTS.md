# UI Showcase — Test Results (Fase 2)

Ejecutado dentro de `ui-showcase/` (proyecto standalone). Fecha: 2026-07-21.

## Re-verificación FINAL (post-rediseño minimalista + componente DataTable)

Cambios de frontend cubiertos: home `/` convertida en landing pura (hero 1 columna
+ FeatureGrid + grid "Explora por categoría"), galería movida solo a `/components`,
motion kinetic y fondo de puntos eliminados, y nuevo componente **DataTable**
(registry 18 → 19, slug `data-table`, categoría `Datos`).

Conteos reales tras re-correr ambas suites:

- **Unit (vitest)** — `npm test`: `2 passed (2)` archivos, `9 passed (9)` tests.
- **E2E (Playwright, chromium)** — `npm run test:e2e`: `16 passed (16)`. +3 tests nuevos del DataTable. 3 corridas consecutivas en verde.

### Cambios de esta corrida (solo tests/config)

- `tests/unit/registry.test.ts`: `18 → 19` componentes. Las aserciones de slug único,
  name/code no vacíos, preview función y category válida pasan con la entrada
  `data-table` (category `data`, label `Datos`).
- `tests/e2e/showcase.spec.ts` y `tests/e2e/components-pages.spec.ts`: conteos
  `18 → 19` en tarjetas y enlaces.
- **Nuevo** `tests/e2e/data-table.spec.ts` (3 tests, navega a `/components/data-table`):
  - Orden: click en la cabecera "Asistencias" pone `aria-sort=ascending` y cambia la
    1ª fila.
  - Búsqueda: teclear "López" reduce el número de filas y deja visible "Ana López".
  - Paginación: "Siguiente" avanza el indicador `1–6 de 16` → `7–12 de 16`.
- Robustez de hidratación: los tests que dependen de `fill`/click único
  (búsqueda, paginación, y los pre-existentes dialog/theme de `showcase.spec.ts`) se
  gatean con una sonda de hidratación (`ensureHydrated`, click en cabetera sortable
  hasta que cambia `aria-sort`) o se envuelven en `expect(async…).toPass()`.

### Nota técnica (por qué la sonda de hidratación)

El input de búsqueda es un input controlado de React montado como isla Astro
`client:load`. Escribir en él **antes** de que React hidrate envenena el value-tracker
de React (el `onChange` posterior nunca dispara y el filtro no ocurre). Las
interacciones por `click` (onClick) son inmunes, por eso el test de orden se auto-cura
con `toPass`. La sonda `ensureHydrated` fuerza y confirma la hidratación con un click
antes de tocar el input, dejando el value-tracker limpio.

## Unit (vitest) — `npm test`

```
Test Files  2 passed (2)
     Tests  9 passed (9)
```

- `tests/unit/derive-brand-scale.test.ts` (5): escala de marca para #465FFF y edge cases.
- `tests/unit/registry.test.ts` (4): 19 componentes, slug único, name/code no vacíos +
  preview función + category válida, y label presente por cada category usada.

## E2E (Playwright, chromium) — `npm run test:e2e`

```
16 passed (16)
```

webServer: `npm run build && npm run preview` (Astro preview, puerto 4321).

- Galería `/components`: 19 tarjetas + 19 enlaces `Ver … →`, 6 secciones de categoría.
- Landing `/`: hero (`…la marca del gym`) + CTAs "Explorar componentes" (→`/components`)
  y "Explorar por categoría" (→`#explora`).
- DataTable: orden, búsqueda y paginación (3 tests nuevos).
- Copy button, toggle de tema, dialog (focus trap + Esc), dropdown teclado, select
  `aria-activedescendant`, docs sidebar.

## Bugs de producto

- **Copy stale, no bloqueante**: `src/components/showcase/LandingHero.tsx` mantiene el
  literal `18` en el hero (`stats[0]` = `['18','Componentes']` línea 4, y el párrafo
  "18 componentes React…" línea 23) pese a que el registry ya tiene 19 componentes.
  Es copy de producto, no de test — reportado a main, no parcheado.
