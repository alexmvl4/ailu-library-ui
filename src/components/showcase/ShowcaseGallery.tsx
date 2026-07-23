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
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl text-foreground">
                  {categoryLabels[category]}
                </h2>
                <span className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                  {entries.length}
                </span>
              </div>
              <p className="max-w-2xl text-sm text-muted-foreground">
                {categoryDescriptions[category]}
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {entries.map((entry) => (
                <ComponentPreview
                  key={entry.slug}
                  slug={entry.slug}
                  name={entry.name}
                  code={entry.code}
                  preview={entry.preview}
                  description={componentDescriptions[entry.slug]}
                  href={withLinks ? `/components/${entry.slug}` : undefined}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
