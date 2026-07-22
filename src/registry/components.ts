import type { ComponentType } from 'react';
import { ButtonPreview } from '@/components/previews/ButtonPreview';
import { InputPreview } from '@/components/previews/InputPreview';
import { CheckboxPreview } from '@/components/previews/CheckboxPreview';
import { RadioPreview } from '@/components/previews/RadioPreview';
import { SwitchPreview } from '@/components/previews/SwitchPreview';
import { SelectPreview } from '@/components/previews/SelectPreview';
import { CardPreview } from '@/components/previews/CardPreview';
import { BadgePreview } from '@/components/previews/BadgePreview';
import { AvatarPreview } from '@/components/previews/AvatarPreview';
import { AccordionPreview } from '@/components/previews/AccordionPreview';
import { TablePreview } from '@/components/previews/TablePreview';
import { DataTablePreview } from '@/components/previews/DataTablePreview';
import { TabsPreview } from '@/components/previews/TabsPreview';
import { DropdownMenuPreview } from '@/components/previews/DropdownMenuPreview';
import { AlertPreview } from '@/components/previews/AlertPreview';
import { ToastPreview } from '@/components/previews/ToastPreview';
import { ProgressPreview } from '@/components/previews/ProgressPreview';
import { DialogPreview } from '@/components/previews/DialogPreview';
import { TooltipPreview } from '@/components/previews/TooltipPreview';

export type ComponentCategory =
  | 'inputs'
  | 'display'
  | 'feedback'
  | 'overlay'
  | 'navigation'
  | 'data';

export interface RegistryEntry {
  readonly slug: string;
  readonly name: string;
  readonly category: ComponentCategory;
  readonly preview: ComponentType;
  readonly code: string;
}

export const categoryLabels: Record<ComponentCategory, string> = {
  inputs: 'Formularios',
  display: 'Presentación',
  data: 'Datos',
  navigation: 'Navegación',
  overlay: 'Overlays',
  feedback: 'Feedback',
};

export const categoryDescriptions: Record<ComponentCategory, string> = {
  inputs: 'Captura de datos y controles de formulario del socio.',
  display: 'Presentación de contenido, identidad y estado.',
  data: 'Tablas y estructuras para listados operativos.',
  navigation: 'Movimiento entre vistas y acciones contextuales.',
  overlay: 'Capas flotantes: diálogos y ayudas sobre el flujo.',
  feedback: 'Comunicación de resultado, progreso y avisos.',
};

export const componentDescriptions: Record<string, string> = {
  button: 'Acción primaria con variantes de énfasis y estados.',
  input: 'Campo de texto accesible con placeholder y estado deshabilitado.',
  checkbox: 'Selección múltiple con etiqueta asociada.',
  radio: 'Selección única dentro de un grupo mutuamente excluyente.',
  switch: 'Interruptor de encendido/apagado controlado.',
  select: 'Selector desplegable con teclado y aria completo.',
  card: 'Contenedor con encabezado, cuerpo y pie para agrupar contenido.',
  badge: 'Etiqueta compacta de estado o categoría.',
  avatar: 'Representación de socio con imagen o iniciales de respaldo.',
  accordion: 'Secciones expandibles para revelar contenido progresivamente.',
  table: 'Tabla de datos con encabezados y filas para listados.',
  'data-table': 'Tabla avanzada con orden, búsqueda, paginación y selección.',
  tabs: 'Navegación entre paneles de contenido relacionados.',
  'dropdown-menu': 'Menú de acciones con navegación por teclado.',
  alert: 'Mensaje contextual de estado dentro del flujo.',
  toast: 'Notificación efímera tras una acción del usuario.',
  progress: 'Indicador de avance de una tarea o meta.',
  dialog: 'Ventana modal con trampa de foco y cierre con Escape.',
  tooltip: 'Ayuda contextual al enfocar o pasar el cursor.',
};

export const registry: readonly RegistryEntry[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'inputs',
    preview: ButtonPreview,
    code: `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}`,
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'inputs',
    preview: InputPreview,
    code: `import { Input } from "@/components/ui/input";

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input placeholder="Nombre del socio" />
      <Input type="email" placeholder="correo@gimnasio.mx" />
      <Input placeholder="Deshabilitado" disabled />
    </div>
  );
}`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'inputs',
    preview: CheckboxPreview,
    code: `import { Checkbox } from "@/components/ui/checkbox";

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox label="Recibir recordatorios de clase" defaultChecked />
      <Checkbox label="Aceptar términos y condiciones" />
      <Checkbox label="Opción deshabilitada" disabled />
    </div>
  );
}`,
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'inputs',
    preview: RadioPreview,
    code: `import { Radio, RadioGroup } from "@/components/ui/radio";

export function Example() {
  return (
    <RadioGroup label="Vertical favorita">
      <Radio name="vertical" label="Boxeo" defaultChecked />
      <Radio name="vertical" label="CrossFit" />
      <Radio name="vertical" label="Yoga" />
    </RadioGroup>
  );
}`,
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'inputs',
    preview: SwitchPreview,
    code: `import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export function Example() {
  const [on, setOn] = useState(true);
  return <Switch checked={on} onCheckedChange={setOn} aria-label="Notificaciones" />;
}`,
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'inputs',
    preview: SelectPreview,
    code: `import { useState } from "react";
import { Select } from "@/components/ui/select";

const options = [
  { value: "boxeo", label: "Boxeo" },
  { value: "mma", label: "MMA" },
  { value: "yoga", label: "Yoga", disabled: true },
];

export function Example() {
  const [value, setValue] = useState("");
  return (
    <Select
      options={options}
      value={value}
      onValueChange={setValue}
      placeholder="Elige una clase"
      aria-label="Clase"
    />
  );
}`,
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'display',
    preview: CardPreview,
    code: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Plan Premium</CardTitle>
        <CardDescription>Acceso ilimitado a todas las clases.</CardDescription>
      </CardHeader>
      <CardContent>Incluye boxeo, MMA, CrossFit y yoga.</CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">Cancelar</Button>
        <Button size="sm">Contratar</Button>
      </CardFooter>
    </Card>
  );
}`,
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'display',
    preview: BadgePreview,
    code: `import { Badge } from "@/components/ui/badge";

export function Example() {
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
}`,
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'display',
    preview: AvatarPreview,
    code: `import { Avatar } from "@/components/ui/avatar";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm" fallback="AL" />
      <Avatar size="md" fallback="MJ" />
      <Avatar size="lg" src="https://i.pravatar.cc/120?img=12" alt="Socio" />
    </div>
  );
}`,
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'display',
    preview: AccordionPreview,
    code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Example() {
  return (
    <Accordion type="single" defaultValue={["1"]} className="w-full max-w-md">
      <AccordionItem value="1">
        <AccordionTrigger>¿Puedo congelar mi membresía?</AccordionTrigger>
        <AccordionContent>Sí, hasta 30 días al año sin costo.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="2">
        <AccordionTrigger>¿Incluye todas las verticales?</AccordionTrigger>
        <AccordionContent>Boxeo, MMA, BJJ, CrossFit y yoga.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'data',
    preview: TablePreview,
    code: `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Socio</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead>Estatus</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">Ana López</TableCell>
          <TableCell>Premium</TableCell>
          <TableCell>Activo</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,
  },
  {
    slug: 'data-table',
    name: 'Data Table',
    category: 'data',
    preview: DataTablePreview,
    code: `import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";

interface Member {
  id: string;
  name: string;
  plan: string;
  status: "Activo" | "Vencido" | "Pausado";
  attendances: number;
}

const columns: DataTableColumn<Member>[] = [
  { key: "name", header: "Socio", accessor: (r) => r.name, sortable: true },
  { key: "plan", header: "Plan", accessor: (r) => r.plan, sortable: true },
  {
    key: "status",
    header: "Estado",
    accessor: (r) => r.status,
    sortable: true,
    render: (r) => (
      <Badge variant={r.status === "Activo" ? "success" : "destructive"}>
        {r.status}
      </Badge>
    ),
  },
  {
    key: "attendances",
    header: "Asistencias",
    accessor: (r) => r.attendances,
    sortable: true,
    align: "right",
  },
];

export function Example({ members }: { members: Member[] }) {
  return (
    <DataTable
      columns={columns}
      data={members}
      getRowId={(r) => r.id}
      caption="Socios del gimnasio"
      searchable
      selectable
      pageSize={6}
    />
  );
}`,
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'navigation',
    preview: TabsPreview,
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Example() {
  return (
    <Tabs defaultValue="rutina" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="rutina">Rutina</TabsTrigger>
        <TabsTrigger value="progreso">Progreso</TabsTrigger>
      </TabsList>
      <TabsContent value="rutina">Tu rutina de hoy.</TabsContent>
      <TabsContent value="progreso">12 asistencias este mes.</TabsContent>
    </Tabs>
  );
}`,
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'navigation',
    preview: DropdownMenuPreview,
    code: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Acciones</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Gestionar</DropdownMenuLabel>
        <DropdownMenuItem>Ver perfil</DropdownMenuItem>
        <DropdownMenuItem>Editar plan</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Dar de baja</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'feedback',
    preview: AlertPreview,
    code: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function Example() {
  return (
    <Alert variant="success">
      <AlertTitle>Pago confirmado</AlertTitle>
      <AlertDescription>Tu membresía se renovó correctamente.</AlertDescription>
    </Alert>
  );
}`,
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'feedback',
    preview: ToastPreview,
    code: `import { ToastProvider, useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

function Trigger() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({ title: "Asistencia registrada", variant: "success" })
      }
    >
      Notificar
    </Button>
  );
}

export function Example() {
  return (
    <ToastProvider>
      <Trigger />
    </ToastProvider>
  );
}`,
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'feedback',
    preview: ProgressPreview,
    code: `import { Progress } from "@/components/ui/progress";

export function Example() {
  return <Progress value={60} />;
}`,
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'overlay',
    preview: DialogPreview,
    code: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Cancelar membresía</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Cancelar tu membresía?</DialogTitle>
          <DialogDescription>Perderás el acceso a las clases.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Conservar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Cancelar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'overlay',
    preview: TooltipPreview,
    code: `import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Tooltip content="Próxima clase: 18:00" side="top">
      <Button variant="outline">Pasa el cursor</Button>
    </Tooltip>
  );
}`,
  },
];
