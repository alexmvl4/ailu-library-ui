import { CodeBlock } from '@/components/showcase/CodeBlock';

const installCode = 'npm install @ailu-ui/react react react-dom';

const setupCode = `@import "tailwindcss";
@import "@ailu-ui/react/styles.css";`;

const usageCode = `import { Button } from '@ailu-ui/react';

export function App() {
  return <Button>Hola</Button>;
}`;

export function InstallSection() {
  return (
    <section
      id="instalacion"
      data-testid="install-section"
      className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="flex flex-col gap-1.5">
        <span className="kicker text-primary">Instalación</span>
        <h2 className="font-display text-2xl text-foreground">
          Empieza en un minuto
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Instala el paquete desde npm y empieza a componer interfaces
          accesibles con tema claro/oscuro.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-on-primary">
              1
            </span>
            Instala el paquete
          </div>
          <CodeBlock code={installCode} label="Terminal" />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-on-primary">
              2
            </span>
            Importa los estilos (Tailwind v4)
          </div>
          <CodeBlock code={setupCode} label="app.css" />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-on-primary">
            3
          </span>
          Úsalo en tu aplicación
        </div>
        <CodeBlock code={usageCode} label="App.tsx" />
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        Requiere Tailwind v4 en el proyecto consumidor. El modo oscuro se activa
        con{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
          data-theme="dark"
        </code>{' '}
        en el elemento raíz.
      </p>
    </section>
  );
}
