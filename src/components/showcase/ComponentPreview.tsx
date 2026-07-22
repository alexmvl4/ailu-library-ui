import { useState, type ComponentType } from 'react';
import { CodeBlock } from '@/components/showcase/CodeBlock';

export interface ComponentPreviewProps {
  name: string;
  code: string;
  preview: ComponentType;
  description?: string;
  slug?: string;
}

type Tab = 'preview' | 'code';

export function ComponentPreview({
  name,
  code,
  preview: Preview,
  description,
  slug,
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
      className="group rounded-xl border border-border bg-card transition-colors hover:border-muted-foreground/30"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-display text-base text-card-foreground">{name}</h3>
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
      <div className="p-6">
        {tab === 'preview' ? (
          <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border/70 p-8">
            <Preview />
          </div>
        ) : (
          <CodeBlock code={code} />
        )}
      </div>
    </section>
  );
}
