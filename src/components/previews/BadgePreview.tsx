import { Badge } from '@/components/ui/badge';

export function BadgePreview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Activo</Badge>
      <Badge variant="warning">Por vencer</Badge>
      <Badge variant="destructive">Vencido</Badge>
    </div>
  );
}
