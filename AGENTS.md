# Guía del repositorio para agentes

Monorepo con dos piezas:

| Ruta | Qué es |
| --- | --- |
| `packages/react/` | La librería publicada, `@ailu-ui/react`. **Aquí vive el código de los componentes.** |
| `src/` | El showcase en Astro que documenta la librería. Consume el paquete, no lo define. |

## Antes de tocar nada

El catálogo completo —91 componentes con sus props, defaults y ejemplos— está
en **`public/llms.txt`**, generado desde el registry. Léelo antes de crear un
componente: buena parte de lo que parece que falta ya existe con otro nombre.

También se publica dentro del paquete, así que desde un proyecto consumidor
está en `node_modules/@ailu-ui/react/dist/llms.txt`.

## Añadir un componente

1. **El componente**: `packages/react/src/<slug>.tsx`, en kebab-case.
   - `import { cn } from './cn';` para componer clases.
   - `React.forwardRef` y props tipadas. Nada de `any`.
   - Comentarios solo donde el *porqué* no se deduce del código.
2. **Exportarlo**: añade `export * from './<slug>';` en
   `packages/react/src/index.ts`.
3. **El preview**: `src/components/previews/<Name>Preview.tsx`. Componente sin
   props que muestre las variantes principales.
4. **Registrarlo**: entrada en `src/registry/components.ts` con `slug`, `name`,
   `category`, `preview`, `code` y `props`. La galería y el `llms.txt` salen de
   ahí, así que unas props mal documentadas se propagan a los dos.
5. `npm --prefix packages/react run build` debe pasar sin errores.

## Reglas de color

Nunca hardcodees un color. Todo sale de los tokens del tema, que son los que
hacen funcionar el modo oscuro:

```tsx
// mal: en modo oscuro queda fondo blanco con texto blanco
className="bg-white text-gray-900"

// bien
className="bg-card text-card-foreground"
```

Tokens disponibles: `background`, `foreground`, `card`, `card-foreground`,
`muted`, `muted-foreground`, `border`, `input`, `ring`, `primary`,
`on-primary`, `secondary`, `destructive`, `success`, `warning`, `info`. Para
mezclas, `color-mix(in srgb, var(--primary) 14%, var(--card))`.

Hay un test que falla si aparece un color literal en un `className`.

## Vocabulario de la API

Estas convenciones existen para que sean **predecibles**. Si un componente
nuevo inventa un nombre distinto para lo mismo, quien lo consuma —persona o
agente— tendrá que ir a leer el código para saber cómo se llama.

| Concepto | Prop canónica | Nota |
| --- | --- | --- |
| Cambio de valor | `onValueChange` | Emite el valor ya tipado, no el evento. |
| Elegir una opción | `onSelect` | Devuelve la opción entera, no solo su id. |
| Abrir/cerrar overlay | `isOpen` + `onOpenChange` | |
| Pulsación | `onPress` | Convive con el `onClick` nativo. |
| Deshabilitado | `isDisabled` | |
| Estado de carga | `isPending` (acciones) · `isLoading` (datos) | |
| Validación | `isInvalid` + `errorMessage` | |
| Ancho completo | `fullWidth` | |
| Solo icono | `isIconOnly` | |

Booleanos de estado con prefijo `is`. Colores semánticos: `default`, `accent`,
`success`, `warning`, `danger`. Fechas y horas como cadenas ISO (`YYYY-MM-DD`,
`HH:mm`), nunca objetos `Date` en la API pública.

**Deuda conocida**: unos pocos componentes antiguos aceptan `disabled` en vez
de `isDisabled`, y `Table` exporta piezas sueltas (`TableHeader`) en lugar de
compound (`Table.Header`). Se mantienen por retrocompatibilidad. En componentes
nuevos usa siempre la columna canónica.

## Accesibilidad

- Un control sin texto visible necesita `aria-label`. `IconButton` lo exige en
  el tipo, así que olvidarlo es un error de compilación.
- Los iconos decorativos van con `aria-hidden="true"`.
- Los overlays atrapan el foco y lo devuelven al disparador al cerrarse.

## Animaciones

Todas comparten curva y duración: `cubic-bezier(0.22, 1, 0.36, 1)` a 260 ms.
Los componentes que se desmontan retienen el nodo con un estado `mounted`
mientras dura la salida, cancelan las animaciones previas antes de arrancar la
siguiente —si no compiten por su `fill: 'both'`— y respetan
`prefers-reduced-motion` reduciendo la duración a 0.

## Comandos

```bash
npm run dev                              # showcase en :4321
npm test                                 # vitest
npm --prefix packages/react run build    # build del paquete + llms.txt
node scripts/generate-llms.mjs           # solo el catálogo
```

## Trampa de entorno

El showcase resuelve `@ailu-ui/react` desde el **registro npm**, no desde
`packages/react`. Tras editar el paquete hay que reconstruirlo y copiar `dist/`
a `node_modules/@ailu-ui/react/dist/`, o los cambios no se ven en la galería.
