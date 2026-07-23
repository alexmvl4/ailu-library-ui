import { useState, type ComponentType } from 'react';
import { CodeBlock } from '@/components/showcase/CodeBlock';

export interface ComponentPreviewProps {
  name: string;
  code: string;
  preview: ComponentType;
  description?: string;
  slug?: string;
  href?: string;
}

type Tab = 'preview' | 'code';

export function ComponentPreview({
  name,
  code,
  preview: Preview,
  description,
  slug,
  href,
}: ComponentPreviewProps) {
  const [tab, setTab] = useState<Tab>('preview');

  const tabClass = (active: boolean) =>
    `relative px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
      active
        ? 'bg-card text-foreground shadow-soft'
        : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <section
      data-testid="component-card"
      data-slug={slug}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          {href ? (
            <a
              href={href}
              data-testid="component-link"
              className="group/link inline-flex items-center gap-1 font-display text-base text-card-foreground transition-colors hover:text-primary"
            >
              {name}
              <span className="text-muted-foreground transition-all group-hover/link:translate-x-0.5 group-hover/link:text-primary">
                →
              </span>
            </a>
          ) : (
            <h3 className="font-display text-base text-card-foreground">
              {name}
            </h3>
          )}
          {description ? (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <div
          role="tablist"
          aria-label={`Vista de ${name}`}
          className="flex gap-1 rounded-lg border border-border bg-muted p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'preview'}
            className={tabClass(tab === 'preview')}
            onClick={() => setTab('preview')}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'code'}
            className={tabClass(tab === 'code')}
            onClick={() => setTab('code')}
          >
            Código
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {tab === 'preview' ? (
          <div className="flex min-h-40 flex-1 items-center justify-center rounded-xl border border-dashed border-border bg-[color-mix(in_srgb,var(--muted)_45%,var(--background))] p-8">
            <Preview />
          </div>
        ) : (
          <CodeBlock code={code} />
        )}
      </div>
    </section>
  );
}
