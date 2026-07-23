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
      className="flex flex-col gap-6"
    >
      <div
        data-testid="playground-preview"
        className="w-full rounded-2xl border border-border bg-card shadow-soft"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
          <span className="kicker text-muted-foreground">Preview</span>
          <span className="font-display text-sm text-card-foreground">
            {name}
          </span>
        </div>
        <div className="flex min-h-[20rem] items-center justify-center rounded-b-2xl bg-[color-mix(in_srgb,var(--muted)_35%,var(--background))] p-8">
          <Preview />
        </div>
      </div>

      <div data-testid="playground-code" className="w-full">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="kicker text-muted-foreground">Uso</span>
          <a
            href="/components#instalacion"
            className="text-xs font-medium text-primary transition-colors hover:text-primary-deep"
          >
            Guía de instalación →
          </a>
        </div>
        <CodeBlock code={code} label={`${name}.tsx`} />
      </div>
    </section>
  );
}
