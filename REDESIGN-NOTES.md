# Rediseño UI Showcase — dirección minimalista

Showcase standalone del sistema de diseño (18 componentes + registry como
fuente de verdad). Tras descartar el enfoque "kinetic" (motion protagonista,
aurora, glass, glow, marquee — se sentía genérico/recargado), la dirección
vigente es **minimalista, simple y limpia**: prioridad al contenido y a los
componentes, no a los efectos.

## Principios

- **Menos es más**: mucho espacio en blanco, retícula tranquila, jerarquía
  tipográfica sobria. Sin asimetrías forzadas ni superposiciones dramáticas.
- **Paleta contenida**: fondo neutro (blanco/gris muy claro en light; gris muy
  oscuro sobrio en dark). **Un solo acento = `--primary` de marca**, usado con
  moderación (enlaces, foco, CTA, item activo del sidebar). Bordes finos,
  superficies planas, sombra apenas perceptible (`--shadow-sm/md`).
- **Tipografía**: Satoshi (cuerpo, `--font-sans`) + Clash Display (`.font-display`,
  headings a tamaño moderado, sin gradientes de texto ni display gigante).
  JetBrains Mono (`--font-mono`) solo para labels/kickers pequeños (`.kicker`).
- **Motion mínimo**: solo transiciones sutiles de estado y hover (colores,
  desplazamientos de 2px). Sin animaciones de entrada llamativas, sin
  scroll-reveals, sin spring/física. El landing y las tarjetas se renderizan
  **estáticos y visibles** (opacity 1) — cero contenido oculto tras un reveal.
  `motion` sigue instalado y disponible (`Reveal`/`useEntrance` quedan como
  helpers sutiles), pero el landing ya no lo usa.

## Tokens (`src/styles/theme.css`)

- Se **eliminaron** los tokens kinetic (aurora, glass, glow, accent naranja,
  stage, gradiente de texto, marquee/keyframes). Todo el color pasa por
  variables de tema; cero hex/px sueltos; el acento siempre desde `--primary`.
- Neutros afinados para el look limpio: `--muted`, `--border`, `--surface`
  y sombras suaves. Light y dark.
- Utilidades conservadas: `.font-display`, `.font-mono`, `.kicker`.
- `prefers-reduced-motion`: media query global que anula animaciones/transiciones.

## Home bento + Playground de detalle (combinación B + A)

- **Home `/` — mosaico bento con mini-previews vivos** (`CategoryBento.tsx`,
  island `client:visible`): reemplaza la sección plana "Explora por categoría".
  6 celdas de distinto tamaño (grid `lg:grid-cols-4` + `auto-rows` + spans; la
  celda de Datos es grande 2×2), una por categoría. Dentro de cada celda un
  **mini-preview real** montado con los componentes de `@/components/ui/*`
  (Formularios→Switch+Button, Presentación→Avatar+Badge, Datos→Table,
  Navegación→Tabs, Overlays→Tooltip, Feedback→Progress). Todo se instancia
  dentro de la island (no se serializan funciones como props de Astro). El
  header de cada celda enlaza a `/components#<category>`; la galería completa
  sigue **sin** aparecer en la home. `FeatureGrid` queda como sección de
  features pura (ya no recibe `categories`); el `id="explora"` (destino del CTA
  del hero) se movió a `CategoryBento`. Colapsa a 1 col (móvil) / 2 col (sm).
- **Detalle `/components/<slug>` — playground de 3 zonas** (`ComponentPlayground.tsx`):
  sustituye las tabs Preview|Código. Zona izquierda = `DocsSidebar` (sin cambios);
  centro = panel de preview grande siempre visible; derecha = panel de código
  siempre visible (sticky) con `CodeBlock` + copiar. En desktop preview y código
  conviven lado a lado (`lg:flex-row`); en móvil/tablet se apilan. El registry no
  modela variantes; no se añadió metadata (cambio aditivo omitido) — el preview
  central queda destacado. `ComponentPreview` (tabs) queda intacto y lo sigue
  usando la galería `/components`.

## Estructura

- `index.astro` (home `/`): **landing pura** — hero + FeatureGrid + CategoryBento
  (bento con mini-previews vivos). **Ya NO renderiza la galería de componentes**;
  los 19 componentes viven solo en `/components` y su detalle `/components/<slug>`.
  El registry y `ShowcaseGallery` siguen vivos (se usan en `/components`).
- `layouts/BaseLayout.astro`: landing (header + slot + footer), `bg-background`.
- `layouts/DocsLayout.astro`: docs con sidebar tranquilo + contenido aireado.
- `LandingHero.tsx`: hero sobrio y honesto (kicker + título + copy + 2 CTA +
  3 stats) y una tarjeta de socio plana compuesta de componentes reales.
  **Estático** (solo el `Switch` es interactivo).
- `FeatureGrid.tsx`: value props + categorías, **estático** (sin hydration).
- `ShowcaseGallery.tsx`: galería agrupada por categoría, **estática** (sin
  stagger/motion); las tarjetas interactivas viven en `ComponentPreview`.
- `ComponentPreview.tsx`: tarjeta plana con borde, tabs Preview|Código y copiar.
- `DocsSidebar.tsx`: sidebar con item activo marcado por borde `--primary`
  (sin `layoutId`/motion), colapsable en móvil, accesible por teclado.

## Deps

- Sin deps nuevas. `motion` (ya presente) sigue en uso mínimo por los helpers.
- Se añadió `<link>` a JetBrains Mono (Google Fonts) en ambos layouts para
  `.kicker`/`.font-mono` (uso pequeño). Clash Display + Satoshi vía Fontshare.

## Verificación

- `npm run build`: OK, **20 páginas**.
- `npx vitest run`: **9/9** (registry + brand-scale).
- Dev (Playwright DOM): **0 errores de hidratación** en normal y en
  `reducedMotion: reduce`; **18 tarjetas visibles** (opacity 1) en `/` y
  `/components`; slug page renderiza; toggle de tema light↔dark funciona.

## Impacto e2e

**Nuevos data-testid (para anclar e2e):**

- `bento-cell` (6, en la home `/`, con `data-category`); cada celda contiene un
  mini-preview interactivo real. Header enlaza a `/components#<category>`.
- `playground-preview` y `playground-code` (1 cada uno, en el detalle
  `/components/<slug>`).

**Cambio de markup que afecta e2e existente:**

- Detalle: **desaparecen las tabs `Preview`/`Código`** — preview y código conviven
  lado a lado. Las aserciones de `components-pages.spec.ts` que hacen
  `card.getByRole('tab', { name: 'Preview'|'Código' })` y el click de tab ya no
  aplican al detalle; en su lugar el código está siempre visible dentro de
  `playground-code` (con `copy-button`) y el preview dentro de `playground-preview`.
  `component-card` sigue presente en el detalle (envuelve el playground).
- Home: la sección plana "Explora por categoría" se sustituye por el bento
  (`bento-cell`). El CTA del hero sigue apuntando a `#explora` (ahora en el bento).
- Índice `/components` (galería): **sin cambios** — sigue con tabs, `component-card`
  (19), `component-link` (19), `copy-button`. Los tests de galería siguen válidos.

data-testid y locators **preservados**, sin cambios de contrato:

- `component-card` (19 en `/components`; +1 en cada detalle envolviendo el playground),
  `component-link` (18, texto `Ver <Name> →`, href `/components/<slug>`),
  `copy-button` (`Copiar`/`Copiado`), `docs-sidebar`.
- Tabs con nombres `Preview`/`Código`; toggle de tema con accesible name `Tema`
  (mismo botón/handler); `data-theme` light↔dark en `<html>`.
- Hero: h1 sigue conteniendo "la marca del gym"; CTA `Explorar componentes`
  → `/components` y `Explorar por categoría` → `#explora` (FeatureGrid).
- `section#<category>` por categoría en `/components`.
- **`tests/e2e/showcase.spec.ts` actualizado**: las aserciones de galería/copy/
  dialog se movieron de `/` a `/components`; el CTA secundario del hero pasó de
  `Ver la galería`/`#galeria` a `Explorar por categoría`/`#explora`. Suite e2e
  completa **13/13 verde**.
- A11y intacta: focus trap Dialog, teclado Dropdown, aria Select.

Markup nuevo: kickers en mono (`.kicker`), sin data-testid nuevos ni elementos
que alteren los conteos. El marquee/aurora/glass del intento kinetic fue
**eliminado** por completo (no quedan `hero-marquee` ni componentes Aurora).
