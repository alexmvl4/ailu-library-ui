# Code Review — ui-showcase

Revisor: Senior Code Reviewer · Fecha: 2026-07-20 · Alcance: todo `ui-showcase/` (código nuevo, sin trackear, sin commit).

Spec: `docs/superpowers/specs/2026-07-10-ui-showcase-design.md`.

## Fortalezas

- **Invariante de tokens respetada.** Ningún componente en `src/components/ui/*` ni las páginas Astro usan hex o `px` sueltos para color: todo pasa por clases Tailwind + tokens (`bg-primary`, `text-on-primary`, `border-border`, `bg-primary-deep`...). Los únicos hex viven donde deben: en `theme.css` (definición de tokens) y dentro de la lógica pura de `derive-brand-scale.ts`/`contrast.ts` (`#ffffff`/`#111827` como candidatos de contraste, no como estilo). El acento **siempre** sale de `--primary`/`--ecme-primary*`.
- **Branding modular y con fallback robusto.** `BrandProvider` aplica primero el env (paint inmediato con la marca), luego intenta el endpoint y solo re-tinta si responde OK con `primary_color` string no vacío. Maneja: sin `PUBLIC_API_URL`, `!res.ok`, JSON inesperado (narrowing con `typeof`/`in`), y excepción (`catch`). El flag `active` evita re-aplicar tras desmontar. Exactamente el data-flow de la Sección 5.
- **Parity real con apps/web.** `derive-brand-scale.ts` es un port byte-for-byte de `apps/web/lib/branding/derive-brand-scale.ts` (verificado). El requisito de "misma salida esperada" se cumple a nivel de implementación, no solo de forma.
- **Type safety.** `tsconfig` extiende `astro/tsconfigs/strict`; interfaces `readonly` en el registry y `BrandScale`; narrowing seguro en el fetch; sin `any`.
- **SSR/islands correcto.** No hay acceso a `document`/`window` en render: `applyBrand` guarda `typeof document === 'undefined'`, el resto de accesos al DOM están en `useEffect`. Los previews se pasan como `ComponentType` (referencia de función), no se serializan como props — el registry se importa en el island `ShowcaseGallery` (`client:load`), no cruza la frontera Astro→cliente como dato.
- **Seguridad del CodeBlock.** El snippet se renderiza como texto (`<code>{code}</code>`), sin `dangerouslySetInnerHTML`; copiar usa `navigator.clipboard.writeText` con `try/catch`. Sin superficie de inyección.
- **A11y base sólida.** `role="switch"`+`aria-checked`, `role="dialog"`+`aria-modal`+`aria-labelledby`, `role="menu"/"menuitem"`, combobox/listbox con `aria-expanded`/`aria-controls`, tabs con roving `tabIndex` + flechas, `aria-live="polite"` en toasts, `focus-visible:ring` consistente. Muy por encima del típico showcase.
- **Tests que verifican comportamiento.** El test del registry protege el patrón (18 componentes, slug único, `preview` función, category válida). El E2E cubre lo que dice la Sección 6 (galería carga, copiar, toggle dark, Dialog abre/cierra con Esc). `derive-brand-scale.test.ts` incluye edge cases (hex corto, input inválido, selección de on-primary por contraste).

## Issues

### Críticos (deben arreglarse)

Ninguno. No hay bugs de corrección, fugas de seguridad ni violaciones de la invariante de tokens.

### Importantes (deberían arreglarse)

1. **Dialog no tiene focus trap** — `src/components/ui/dialog.tsx:78-90`.
   Qué: al abrir se hace `ref.current?.focus()` y al cerrar se restaura el foco previo (bien), pero **Tab escapa del modal** hacia el contenido de fondo. No hay contención del foco.
   Por qué importa: WCAG 2.4.3 / patrón dialog modal; el task pedía explícitamente "focus trap/restore". Un usuario de teclado sale del diálogo sin cerrarlo.
   Cómo: en el `useEffect`, interceptar `Tab`/`Shift+Tab` sobre los focusables dentro de `ref.current` y ciclar (primer↔último). Alternativamente enfocar el primer focusable en vez del contenedor.

2. **DropdownMenu: el foco no entra al menú al abrir** — `src/components/ui/dropdown-menu.tsx:86-124`.
   Qué: `onKeyDown` (flechas) vive en el `div[role=menu]`, pero al abrir el foco permanece en el trigger (fuera del menú). Las flechas no navegan hasta que el usuario hace Tab dentro del menú. Tampoco se auto-enfoca el primer `menuitem`.
   Por qué importa: el task pedía "roving focus + Esc + click-outside". Esc y click-outside sí están; el roving focus está incompleto para teclado.
   Cómo: al pasar a `open`, enfocar el primer `[role=menuitem]:not([disabled])` (efecto en `DropdownMenuContent`), y opcionalmente manejar `ArrowDown` desde el trigger para abrir+enfocar.

3. **Faltan las páginas por componente del spec** — `src/pages/`.
   Qué: el spec (Arquitectura y Sección 4) define `pages/components/index.astro` y `pages/components/[slug].astro`. Solo existe `pages/index.astro`, que hospeda toda la galería. El campo `slug` del registry queda sin uso de routing (solo se usa como `key` de React).
   Por qué importa: desviación de la arquitectura acordada; el deep-link por componente (`/components/[slug]`) no existe. Es una simplificación razonable a una sola página, pero no está justificada como decisión.
   Cómo: o añadir las dos páginas consumiendo `slug` (getStaticPaths), o documentar en el spec que v1 colapsó a una sola página de galería y por qué.

4. **Select sin `aria-activedescendant`** — `src/components/ui/select.tsx:76-126`.
   Qué: el resaltado de opción activa por teclado (`active`) es puramente visual (`bg-muted`); el `li[role=option]` no se referencia desde el combobox vía `aria-activedescendant`, y las opciones no tienen `id`.
   Por qué importa: un lector de pantalla no anuncia qué opción está "activa" al navegar con flechas; el patrón listbox queda a medias.
   Cómo: dar `id` a cada `li` y setear `aria-activedescendant={idOfActive}` en el `button[role=combobox]` cuando `open`.

### Menores (nice to have)

5. **CodeBlock sin resaltado de sintaxis** — `src/components/showcase/CodeBlock.tsx:29-31`. El spec (Sección 3) menciona "resaltado + botón Copiar"; hoy es `<pre><code>` plano. `shiki` está disponible (dep transitiva de Astro). Menor: el copiar funciona y es lo esencial.

6. **Tooltip no se cierra con Escape** — `src/components/ui/tooltip.tsx`. WCAG 1.4.13 (content on hover/focus dismissable) pide poder descartar sin mover el puntero/foco. Añadir `onKeyDown` que cierre en `Escape`.

7. **Toasts: regiones live anidadas** — `src/components/ui/toast.tsx:52-64`. El contenedor tiene `aria-live="polite"` y cada toast `role="status"` (que es en sí una live region). Puede provocar doble anuncio en algunos lectores. Dejar solo el contenedor como live region (los hijos sin `role="status"`).

8. **`aria-describedby` del Dialog no conecta la descripción** — `dialog.tsx`. `DialogTitle` enlaza `aria-labelledby`, pero `DialogDescription` no expone un `id` referenciado por `aria-describedby` en el `role=dialog`. Mejora de anuncio.

9. **`RefObject<HTMLDivElement>` en el contexto del menú** — `dropdown-menu.tsx:8`. Con `strictNullChecks` de React 18, `useRef(null)` tipa `current` como posiblemente null; el tipo del contexto asume no-null. Funciona, pero es un pequeño hueco de tipado (usar `RefObject<HTMLDivElement | null>`).

10. **Test unit de parity no ancla valores de apps/web** — `tests/unit/derive-brand-scale.test.ts`. La implementación es idéntica (bien), pero el test valida estructura/propiedades, no un snapshot exacto contra `apps/web`. Si algún día divergen, el test no lo detectaría. Un caso con valores esperados fijos (p.ej. `deep`/`mild`/`subtle` de `#465FFF`) cerraría el candado del requisito "misma salida".

## Recomendaciones

- Cerrar los 3 gaps de teclado (Dialog trap, Dropdown focus-in, Select activedescendant): son baratos y elevan el showcase de "aria puesto" a "navegable por teclado de verdad" — coherente con la sección de Accesibilidad del CLAUDE.md (WCAG 2.1 AA).
- Decidir explícitamente sobre las páginas por-slug: implementarlas o registrar la desviación en el spec. Hoy el `slug` promete un routing que no existe.
- Considerar un snapshot de parity contra `apps/web` para blindar el único requisito duro de "misma salida".
- El E2E cuenta tarjetas por `section.rounded-xl` (acoplado a una clase de estilo); un `data-testid` sería más robusto ante refactors de UI. Menor.

## Veredicto

**¿Listo para cerrar/mergear? Con arreglos.**

El proyecto cumple lo esencial del spec (standalone, Astro solo para el sitio, 18 componentes en registry, branding desde el endpoint con fallback robusto, invariante de tokens intacta, tests verdes) y la calidad de código es alta, sin críticos. Antes de cerrar conviene resolver los 4 importantes —sobre todo los 3 de accesibilidad por teclado, que el propio task marcó como criterio— y decidir el destino de las páginas por-componente que el spec pedía.
