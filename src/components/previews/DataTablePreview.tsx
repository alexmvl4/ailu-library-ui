import { DataTable, type DataTableColumn } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';

interface Member {
  id: string;
  name: string;
  plan: 'Básico' | 'Premium' | 'Elite';
  status: 'Activo' | 'Vencido' | 'Pausado';
  attendances: number;
  lastVisit: string;
}

const members: Member[] = [
  { id: 'm01', name: 'Ana López', plan: 'Premium', status: 'Activo', attendances: 42, lastVisit: '2026-07-19' },
  { id: 'm02', name: 'Beto Ruiz', plan: 'Básico', status: 'Vencido', attendances: 8, lastVisit: '2026-06-02' },
  { id: 'm03', name: 'Carla Díaz', plan: 'Elite', status: 'Activo', attendances: 63, lastVisit: '2026-07-20' },
  { id: 'm04', name: 'Diego Marín', plan: 'Premium', status: 'Pausado', attendances: 21, lastVisit: '2026-05-28' },
  { id: 'm05', name: 'Elena Prado', plan: 'Básico', status: 'Activo', attendances: 15, lastVisit: '2026-07-18' },
  { id: 'm06', name: 'Fabián Soto', plan: 'Elite', status: 'Activo', attendances: 57, lastVisit: '2026-07-21' },
  { id: 'm07', name: 'Gabriela Nava', plan: 'Premium', status: 'Vencido', attendances: 30, lastVisit: '2026-06-11' },
  { id: 'm08', name: 'Hugo Vera', plan: 'Básico', status: 'Pausado', attendances: 5, lastVisit: '2026-04-30' },
  { id: 'm09', name: 'Irene Campos', plan: 'Elite', status: 'Activo', attendances: 48, lastVisit: '2026-07-17' },
  { id: 'm10', name: 'Julio Reyes', plan: 'Premium', status: 'Activo', attendances: 36, lastVisit: '2026-07-16' },
  { id: 'm11', name: 'Karla Bravo', plan: 'Básico', status: 'Vencido', attendances: 11, lastVisit: '2026-06-24' },
  { id: 'm12', name: 'Luis Fonseca', plan: 'Elite', status: 'Activo', attendances: 72, lastVisit: '2026-07-21' },
  { id: 'm13', name: 'Marta Gil', plan: 'Premium', status: 'Pausado', attendances: 19, lastVisit: '2026-05-15' },
  { id: 'm14', name: 'Noé Salas', plan: 'Básico', status: 'Activo', attendances: 24, lastVisit: '2026-07-14' },
  { id: 'm15', name: 'Olivia Cano', plan: 'Elite', status: 'Activo', attendances: 51, lastVisit: '2026-07-20' },
  { id: 'm16', name: 'Pablo Miranda', plan: 'Premium', status: 'Vencido', attendances: 27, lastVisit: '2026-06-08' },
];

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return dateFormatter.format(new Date(y, m - 1, d));
}

const statusVariant = {
  Activo: 'success',
  Vencido: 'destructive',
  Pausado: 'warning',
} as const;

const columns: DataTableColumn<Member>[] = [
  {
    key: 'name',
    header: 'Socio',
    accessor: (r) => r.name,
    sortable: true,
    render: (r) => <span className="font-medium">{r.name}</span>,
  },
  { key: 'plan', header: 'Plan', accessor: (r) => r.plan, sortable: true },
  {
    key: 'status',
    header: 'Estado',
    accessor: (r) => r.status,
    sortable: true,
    render: (r) => (
      <Badge variant={statusVariant[r.status]}>{r.status}</Badge>
    ),
  },
  {
    key: 'attendances',
    header: 'Asistencias',
    accessor: (r) => r.attendances,
    sortable: true,
    align: 'right',
  },
  {
    key: 'lastVisit',
    header: 'Última visita',
    accessor: (r) => r.lastVisit,
    sortable: true,
    align: 'right',
    render: (r) => (
      <span className="text-muted-foreground">{formatDate(r.lastVisit)}</span>
    ),
  },
];

const compactColumns: DataTableColumn<Member>[] = [
  { key: 'name', header: 'Socio', accessor: (r) => r.name, sortable: true },
  { key: 'plan', header: 'Plan', accessor: (r) => r.plan, sortable: true },
  {
    key: 'attendances',
    header: 'Asistencias',
    accessor: (r) => r.attendances,
    sortable: true,
    align: 'right',
  },
];

export function DataTablePreview() {
  return (
    <div className="flex w-full flex-col gap-10">
      <section className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-foreground">
          Completo · orden, búsqueda, paginación y selección
        </h3>
        <DataTable
          columns={columns}
          data={members}
          getRowId={(r) => r.id}
          caption="Socios del gimnasio"
          searchable
          selectable
          searchPlaceholder="Buscar socio o plan…"
          pageSize={6}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-foreground">
          Compacto · solo orden
        </h3>
        <DataTable
          columns={compactColumns}
          data={members.slice(0, 5)}
          getRowId={(r) => r.id}
          caption="Resumen de socios"
          pageSize={5}
        />
      </section>
    </div>
  );
}
