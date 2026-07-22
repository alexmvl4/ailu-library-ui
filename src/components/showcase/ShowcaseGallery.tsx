import { ComponentPreview } from '@/components/showcase/ComponentPreview';
import {
  categoryDescriptions,
  categoryLabels,
  componentDescriptions,
  registry,
  type ComponentCategory,
} from '@/registry/components';

const order: ComponentCategory[] = [
  'inputs',
  'display',
  'data',
  'navigation',
  'overlay',
  'feedback',
];

export interface ShowcaseGalleryProps {
  withLinks?: boolean;
}

export function ShowcaseGallery({ withLinks = false }: ShowcaseGalleryProps) {
  return (
    <div className="flex flex-col gap-16">
      {order.map((category) => {
        const entries = registry.filter((e) => e.category === category);
        if (entries.length === 0) return null;
        return (
          <section key={category} id={category} className="scroll-mt-28">
            <div className="mb-6 flex flex-col gap-1 border-b border-border pb-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-xl text-foreground">
                  {categoryLabels[category]}
                </h2>
                <span className="kicker text-muted-foreground">
                  {entries.length}
                </span>
              </div>
              <p className="max-w-2xl text-sm text-muted-foreground">
                {categoryDescriptions[category]}
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {entries.map((entry) => (
                <div key={entry.slug} className="flex flex-col gap-2">
                  {withLinks ? (
                    <a
                      href={`/components/${entry.slug}`}
                      data-testid="component-link"
                      className="group inline-flex w-fit items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-deep"
                    >
                      Ver {entry.name}
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </a>
                  ) : null}
                  <ComponentPreview
                    slug={entry.slug}
                    name={entry.name}
                    code={entry.code}
                    preview={entry.preview}
                    description={componentDescriptions[entry.slug]}
                  />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
