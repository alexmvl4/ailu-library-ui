import { Container } from '@ailu-ui/react';

const ANCHOS = ['sm', 'md', 'lg', 'xl', 'full'] as const;

export function ContainerPreview() {
  return (
    <div className="flex w-full flex-col gap-2">
      {ANCHOS.map((width) => (
        <Container key={width} width={width} className="rounded-lg bg-muted py-2 text-center text-xs text-muted-foreground">
          width="{width}"
        </Container>
      ))}
    </div>
  );
}
