import type { ComponentType } from 'react';
import { CodeBlock } from '@/components/showcase/CodeBlock';
import type { ExampleDoc, PropDoc, SlotDoc } from '@/registry/components';

export interface ComponentPlaygroundProps {
  name: string;
  code: string;
  preview: ComponentType;
  slug?: string;
  slots?: readonly SlotDoc[];
  props?: readonly PropDoc[];
  output?: string;
  minimalPreview?: ComponentType;
  examples?: readonly ExampleDoc[];
}

export function ComponentPlayground({
  name,
  code,
  preview: Preview,
  slug,
  slots,
  props,
  output,
  minimalPreview: MinimalPreview,
  examples,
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

      {examples && examples.length > 0
        ? examples.map((example) => {
            const ExamplePreview = example.preview;
            const id = example.title
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '');
            return (
              <div
                key={example.title}
                id={id}
                data-testid="playground-example"
                className="w-full scroll-mt-24"
              >
                <div className="mb-2 flex flex-col gap-1">
                  <a
                    href={`#${id}`}
                    className="font-display text-lg text-card-foreground transition-colors hover:text-primary"
                  >
                    {example.title}
                  </a>
                  {example.description ? (
                    <p className="text-sm text-muted-foreground">
                      {example.description}
                    </p>
                  ) : null}
                </div>
                <div className="mb-3 flex min-h-[10rem] items-center justify-center rounded-2xl border border-border bg-card p-8 shadow-soft">
                  <ExamplePreview />
                </div>
                <CodeBlock code={example.code} label={`${example.title}.tsx`} />
              </div>
            );
          })
        : null}

      {MinimalPreview ? (
        <div data-testid="playground-minimal" className="w-full">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="kicker text-muted-foreground">Uso mínimo</span>
          </div>
          <div className="flex min-h-[8rem] w-full items-center justify-center rounded-2xl border border-border bg-card p-8 shadow-soft">
            <MinimalPreview />
          </div>
        </div>
      ) : null}

      {props && props.length > 0 ? (
        <div data-testid="playground-props" className="w-full">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="kicker text-muted-foreground">Props (inputs)</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Prop</th>
                  <th className="px-4 py-3 font-medium">Tipo</th>
                  <th className="px-4 py-3 font-medium">Por defecto</th>
                  <th className="px-4 py-3 font-medium">Descripción</th>
                </tr>
              </thead>
              <tbody>
                {props.map((prop) => (
                  <tr key={prop.name} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3 align-top">
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-card-foreground">
                        {prop.name}
                      </code>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-muted-foreground">
                      {prop.type}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-muted-foreground">
                      {prop.default}
                    </td>
                    <td className="px-4 py-3 align-top text-card-foreground">{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {output ? (
        <div data-testid="playground-output" className="w-full">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="kicker text-muted-foreground">Output</span>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-sm text-card-foreground shadow-soft">
            {output}
          </div>
        </div>
      ) : null}

      {slots && slots.length > 0 ? (
        <div data-testid="playground-slots" className="w-full">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="kicker text-muted-foreground">Slots</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Slot</th>
                  <th className="px-4 py-3 font-medium">Tipo</th>
                  <th className="px-4 py-3 font-medium">Output que renderiza</th>
                  <th className="px-4 py-3 font-medium">Por defecto</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot.name} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3 align-top">
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-card-foreground">
                        {slot.name}
                      </code>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-muted-foreground">
                      {slot.type}
                    </td>
                    <td className="px-4 py-3 align-top text-card-foreground">{slot.output}</td>
                    <td className="px-4 py-3 align-top text-muted-foreground">{slot.default}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}
