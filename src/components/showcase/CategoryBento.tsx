import { useState, type ReactNode } from 'react';
import {
  categoryLabels,
  registry,
  type ComponentCategory,
} from '@/registry/components';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';

function InputsMini() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex items-center gap-2 text-sm text-foreground">
        <Switch
          checked={on}
          onCheckedChange={setOn}
          aria-label="Notificaciones push"
        />
        Notificaciones push
      </label>
      <div className="flex gap-2">
        <Button size="sm">Guardar</Button>
        <Button size="sm" variant="outline">
          Cancelar
        </Button>
      </div>
    </div>
  );
}

function DisplayMini() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <Avatar size="sm" fallback="AL" />
        <Avatar size="sm" fallback="MJ" />
        <Avatar size="sm" src="https://i.pravatar.cc/80?img=12" alt="Socio" />
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Badge variant="success">Activo</Badge>
        <Badge variant="warning">Por vencer</Badge>
      </div>
    </div>
  );
}

function DataMini() {
  return (
    <div className="w-full text-xs">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Socio</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Ana López</TableCell>
            <TableCell>Premium</TableCell>
            <TableCell>
              <Badge variant="success">Activo</Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Beto Ruiz</TableCell>
            <TableCell>Básico</TableCell>
            <TableCell>
              <Badge variant="destructive">Vencido</Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Carla Díaz</TableCell>
            <TableCell>Elite</TableCell>
            <TableCell>
              <Badge variant="success">Activo</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

function NavigationMini() {
  return (
    <Tabs defaultValue="rutina" className="w-full">
      <TabsList>
        <TabsTrigger value="rutina">Rutina</TabsTrigger>
        <TabsTrigger value="progreso">Progreso</TabsTrigger>
      </TabsList>
      <TabsContent value="rutina" className="text-xs text-muted-foreground">
        Tu rutina de hoy.
      </TabsContent>
      <TabsContent value="progreso" className="text-xs text-muted-foreground">
        12 asistencias este mes.
      </TabsContent>
    </Tabs>
  );
}

function OverlayMini() {
  return (
    <Tooltip content="Próxima clase: 18:00" side="top">
      <Button variant="outline" size="sm">
        Ver horario
      </Button>
    </Tooltip>
  );
}

function FeedbackMini() {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Meta mensual</span>
        <span>60%</span>
      </div>
      <Progress value={60} />
    </div>
  );
}

interface BentoCell {
  category: ComponentCategory;
  span: string;
  mini: ReactNode;
}

const cells: BentoCell[] = [
  { category: 'data', span: 'lg:col-span-2 lg:row-span-2', mini: <DataMini /> },
  { category: 'inputs', span: 'lg:col-span-2', mini: <InputsMini /> },
  { category: 'display', span: 'lg:col-span-1', mini: <DisplayMini /> },
  { category: 'navigation', span: 'lg:col-span-1', mini: <NavigationMini /> },
  { category: 'feedback', span: 'lg:col-span-2', mini: <FeedbackMini /> },
  { category: 'overlay', span: 'lg:col-span-2', mini: <OverlayMini /> },
];

function count(category: ComponentCategory): number {
  return registry.filter((e) => e.category === category).length;
}

export function CategoryBento() {
  return (
    <section
      id="explora"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 pb-24 sm:px-8"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="kicker text-primary">Explora por categoría</p>
          <h2 className="font-display mt-3 text-2xl tracking-tight text-foreground sm:text-3xl">
            Cada categoría, en vivo
          </h2>
        </div>
        <a
          href="/components"
          className="hidden text-sm font-medium text-primary hover:text-primary-deep sm:inline"
        >
          Ver todo →
        </a>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[13rem] lg:grid-flow-row-dense lg:grid-cols-4">
        {cells.map((cell) => (
          <div
            key={cell.category}
            data-testid="bento-cell"
            data-category={cell.category}
            className={`flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary ${cell.span}`}
          >
            <a
              href={`/components#${cell.category}`}
              className="group flex items-center justify-between gap-2 border-b border-border px-4 py-3"
            >
              <span className="font-display text-sm text-foreground transition-colors group-hover:text-primary">
                {categoryLabels[cell.category]}
              </span>
              <span className="kicker flex items-center gap-1.5 text-muted-foreground">
                {count(cell.category)}
                <span aria-hidden="true">→</span>
              </span>
            </a>
            <div className="flex flex-1 items-center justify-center overflow-hidden p-4">
              {cell.mini}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
