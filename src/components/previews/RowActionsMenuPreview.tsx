import {
  RowActionsMenu,
  StatusTag,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ailu-ui/react';
import { Pencil, Send, Trash2 } from 'lucide-react';

const SOCIOS = [
  { id: '1', nombre: 'Ana Ruiz', estado: 'active' as const },
  { id: '2', nombre: 'Luis Márquez', estado: 'grace' as const },
  { id: '3', nombre: 'Sofía Cano', estado: 'expired' as const },
];

export function RowActionsMenuPreview() {
  return (
    <Table className="w-full max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>Socio</TableHead>
          <TableHead>Membresía</TableHead>
          <TableHead className="w-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {SOCIOS.map((s) => (
          <TableRow key={s.id}>
            <TableCell>{s.nombre}</TableCell>
            <TableCell><StatusTag status={s.estado} /></TableCell>
            <TableCell>
              <RowActionsMenu
                label={s.nombre}
                actions={[
                  { id: 'edit', label: 'Editar', icon: <Pencil size={14} /> },
                  { id: 'remind', label: 'Enviar recordatorio', icon: <Send size={14} /> },
                  { id: 'delete', label: 'Eliminar', icon: <Trash2 size={14} />, destructive: true },
                ]}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
