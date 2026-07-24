import { ComponentPlayground } from '@/components/showcase/ComponentPlayground';
import { registry } from '@/registry/components';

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
  return (
    <ComponentPlayground
      slug={entry.slug}
      name={entry.name}
      code={entry.code}
      preview={entry.preview}
      slots={entry.slots}
    />
  );
}
