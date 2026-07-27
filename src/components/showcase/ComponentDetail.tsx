import { ComponentPlayground } from '@/components/showcase/ComponentPlayground';
import { registry } from '@/registry/components';
import { componentDocs } from '@/registry/component-docs';
import { minimalPreviews } from '@/components/previews/MinimalPreviews';

export interface ComponentDetailProps {
  slug: string;
}

export function ComponentDetail({ slug }: ComponentDetailProps) {
  const entry = registry.find((e) => e.slug === slug);
  if (!entry) {
    return (
      <p className="text-muted-foreground">
        Componente no encontrado.
      </p>
    );
  }
  // Los campos inline del registro tienen prioridad sobre el mapa de docs.
  const docs = componentDocs[entry.slug];
  return (
    <ComponentPlayground
      slug={entry.slug}
      name={entry.name}
      code={entry.code}
      preview={entry.preview}
      slots={entry.slots}
      props={entry.props ?? docs?.props}
      output={entry.output ?? docs?.output}
      minimalPreview={minimalPreviews[entry.slug]}
      examples={entry.examples}
    />
  );
}
