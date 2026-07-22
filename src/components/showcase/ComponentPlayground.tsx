import type { ComponentType } from 'react';
import { CodeBlock } from '@/components/showcase/CodeBlock';

export interface ComponentPlaygroundProps {
  name: string;
  code: string;
  preview: ComponentType;
  slug?: string;
}

export function ComponentPlayground({
  name,
  code,
  preview: Preview,
  slug,
}: ComponentPlaygroundProps) {
  return (
    <section
      data-testid="component-card"
      data-slug={slug}
      className="flex flex-col gap-6 lg:flex-row lg:items-start"
    >
      <div
        data-testid="playground-preview"
        className="min-w-0 flex-1 rounded-xl border border-border bg-card"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
          <span className="kicker text-muted-foreground">Preview</span>
          <span className="font-display text-sm text-card-foreground">
            {name}
          </span>
        </div>
        <div className="flex min-h-[22rem] items-center justify-center p-8">
          <Preview />
        </div>
      </div>

      <div
        data-testid="playground-code"
        className="w-full lg:sticky lg:top-24 lg:w-[26rem] lg:shrink-0"
      >
        <div className="mb-2">
          <span className="kicker text-muted-foreground">Código</span>
        </div>
        <CodeBlock code={code} />
      </div>
    </section>
  );
}
