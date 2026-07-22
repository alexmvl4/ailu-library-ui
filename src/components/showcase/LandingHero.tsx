import { Button } from '@/components/ui/button';
import { registry } from '@/registry/components';

const componentCount = registry.length;
const categoryCount = new Set(registry.map((entry) => entry.category)).size;

const stats: Array<[string, string]> = [
  [String(componentCount), 'Componentes'],
  [String(categoryCount), 'Categorías'],
  ['2', 'Temas + marca'],
];

export function LandingHero() {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-3xl px-5 pb-8 pt-16 sm:px-8 lg:pt-24">
        <div>
          <p className="kicker text-primary">
            Sistema de diseño · FitnesSardine
          </p>

          <h1 className="font-display mt-5 text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Componentes con la marca del gym
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {componentCount} componentes React + Tailwind, accesibles, con tema
            claro/oscuro y
            un acento que se lee del branding real en tiempo de ejecución. Todo
            sobre tokens, sin un solo hex suelto.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/components">
              <Button size="lg">Explorar componentes</Button>
            </a>
            <a href="#explora">
              <Button size="lg" variant="outline">
                Explorar por categoría
              </Button>
            </a>
          </div>

          <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map(([n, label]) => (
              <div key={label}>
                <div className="font-display text-3xl text-foreground">{n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
