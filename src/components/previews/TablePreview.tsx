import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const rows = [
  { name: 'Ana López', plan: 'Premium', status: 'Activo' },
  { name: 'Beto Ruiz', plan: 'Básico', status: 'Por vencer' },
  { name: 'Carla Díaz', plan: 'Premium', status: 'Vencido' },
];

export function TablePreview() {
  return (
    <Table className="max-w-lg">
      <TableHeader>
        <TableRow>
          <TableHead>Socio</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead>Estatus</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell className="font-medium">{r.name}</TableCell>
            <TableCell>{r.plan}</TableCell>
            <TableCell>
              <Badge
                variant={
                  r.status === 'Activo'
                    ? 'success'
                    : r.status === 'Por vencer'
                      ? 'warning'
                      : 'destructive'
                }
              >
                {r.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
