# Cómo agregar un componente

> **El procedimiento vive ahora en [AGENTS.md](AGENTS.md).**

Este documento describía una estructura que el repositorio ya no tiene: los
componentes vivían en `src/components/ui/` e importaban `@/lib/utils`. Desde que
la librería se extrajo a `packages/react/`, ambas rutas son incorrectas.

Se dejó de mantener porque duplicaba las instrucciones, y una copia duplicada
siempre acaba desincronizándose. Para que no vuelva a pasar, el procedimiento
completo —estructura, reglas de color, vocabulario de props, accesibilidad y
verificación— está en un único sitio:

**→ [AGENTS.md](AGENTS.md)**

Y el catálogo de lo que ya existe, en `public/llms.txt`, generado
automáticamente desde `src/registry/components.ts` para que no pueda quedarse
desfasado.
