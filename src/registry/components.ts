import type { ComponentType } from 'react';
import { ButtonPreview } from '@/components/previews/ButtonPreview';
import { buttonExamples } from '@/registry/button-examples';
import { inputGroupExamples } from '@/registry/input-group-examples';
import { checkboxExamples } from '@/registry/checkbox-examples';
import { radioExamples } from '@/registry/radio-examples';
import { cardExamples } from '@/registry/card-examples';
import { badgeExamples } from '@/registry/badge-examples';
import { chipExamples } from '@/registry/chip-examples';
import { avatarExamples } from '@/registry/avatar-examples';
import { switchExamples } from '@/registry/switch-examples';
import { alertExamples } from '@/registry/alert-examples';
import { InputPreview } from '@/components/previews/InputPreview';
import { InputGroupPreview } from '@/components/previews/InputGroupPreview';
import { CheckboxPreview } from '@/components/previews/CheckboxPreview';
import { RadioPreview } from '@/components/previews/RadioPreview';
import { SwitchPreview } from '@/components/previews/SwitchPreview';
import { SelectPreview } from '@/components/previews/SelectPreview';
import { DatePickerPreview } from '@/components/previews/DatePickerPreview';
import { CardPreview } from '@/components/previews/CardPreview';
import { BadgePreview } from '@/components/previews/BadgePreview';
import { ChipPreview } from '@/components/previews/ChipPreview';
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

export interface SlotDoc {
  /** Nombre de la prop del slot. */
  readonly name: string;
  /** Tipo aceptado por el slot. */
  readonly type: string;
  /** Qué renderiza / output que produce dentro del componente. */
  readonly output: string;
  /** Valor por defecto cuando no se pasa el slot. */
  readonly default: string;
}

export interface PropDoc {
  /** Nombre de la prop (input). */
  readonly name: string;
  /** Tipo TypeScript aceptado. */
  readonly type: string;
  /** Valor por defecto (o "—" si no tiene). */
  readonly default: string;
  /** Qué hace / describe el input. */
  readonly description: string;
}

export interface ExampleDoc {
  /** Título de la sección de ejemplo. */
  readonly title: string;
  /** Explicación breve del ejemplo. */
  readonly description?: string;
  /** Demo interactiva. */
  readonly preview: ComponentType;
  /** Código fuente mostrado bajo la demo. */
  readonly code: string;
}

export interface RegistryEntry {
  readonly slug: string;
  readonly name: string;
  readonly category: ComponentCategory;
  readonly preview: ComponentType;
  readonly code: string;
  /** Slots inyectables documentados (iconos, contenido, etc.). */
  readonly slots?: readonly SlotDoc[];
  /** Props (inputs) documentadas del componente. */
  readonly props?: readonly PropDoc[];
  /** Descripción del output/valor que emite el componente. */
  readonly output?: string;
  /** Ejemplo de uso mínimo (sin className extra ni envoltorios de layout). */
  readonly minimalExample?: string;
  /** Galería de ejemplos con demo + código. */
  readonly examples?: readonly ExampleDoc[];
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
  radio: 'Grupo de selección única con orientación, validación y variantes.',
  switch: 'Interruptor de encendido/apagado controlado.',
  select: 'Selector desplegable con teclado y aria completo.',
  'input-group': 'Agrupa un campo con prefijos, sufijos y botones en un borde común.',
  'date-picker': 'Selector de fecha con calendario navegable, límites y validación.',
  card: 'Contenedor componible con variantes de prominencia y modo pulsable.',
  badge: 'Indicador anclado a otro elemento: contadores, estados y puntos.',
  chip: 'Etiqueta compacta de estado o categoría, con iconos y cierre.',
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
    code: `import { Button } from "@ailu-ui/react";

export function Example() {
  return <Button onPress={() => console.log("Button pressed")}>Click me</Button>;
}`,
    examples: buttonExamples,
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'inputs',
    preview: InputPreview,
    code: `import { Input } from "@ailu-ui/react";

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
    slug: 'input-group',
    name: 'InputGroup',
    category: 'inputs',
    preview: InputGroupPreview,
    code: `import { InputGroup, Button } from "@ailu-ui/react";

export function Example() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix>https://</InputGroup.Prefix>
      <InputGroup.Input placeholder="mi-gimnasio.com" />
      <InputGroup.Suffix className="p-1">
        <Button size="sm">Ir</Button>
      </InputGroup.Suffix>
    </InputGroup>
  );
}`,
    examples: inputGroupExamples,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'inputs',
    preview: CheckboxPreview,
    code: `import { Checkbox } from "@ailu-ui/react";

export function Example() {
  return <Checkbox>Recibir recordatorios de clase</Checkbox>;
}`,
    examples: checkboxExamples,
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'inputs',
    preview: RadioPreview,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function Example() {
  return (
    <RadioGroup label="Vertical favorita" defaultValue="boxeo">
      <Radio value="boxeo">Boxeo</Radio>
      <Radio value="crossfit">CrossFit</Radio>
      <Radio value="yoga">Yoga</Radio>
    </RadioGroup>
  );
}`,
    examples: radioExamples,
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'inputs',
    preview: SwitchPreview,
    code: `import { useState } from "react";
import { Switch } from "@ailu-ui/react";

export function Example() {
  const [on, setOn] = useState(true);
  return <Switch checked={on} onCheckedChange={setOn} aria-label="Notificaciones" />;
}`,
    examples: switchExamples,
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'inputs',
    preview: SelectPreview,
    code: `import { useState } from "react";
import { Select } from "@ailu-ui/react";

import { GiBoxingGlove, GiMeditation } from "react-icons/gi";

// Cada opción puede llevar (opcional) su icono y color de icono.
const options = [
  { value: "boxeo", label: "Boxeo", icon: <GiBoxingGlove />, iconColor: "#ef4444" },
  { value: "mma", label: "MMA" },
  { value: "yoga", label: "Yoga", icon: <GiMeditation />, iconColor: "#a855f7", disabled: true },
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
    props: [
      {
        name: 'options',
        type: 'SelectOption[]',
        default: '—',
        description:
          'Array de opciones. Cada opción: { value, label, disabled?, icon?, iconColor? }. `icon` acepta cualquier nodo (react-icons, lucide, SVG, emoji) e `iconColor` es cualquier color CSS.',
      },
      {
        name: 'value',
        type: 'string',
        default: '—',
        description: 'Valor seleccionado (modo controlado).',
      },
      {
        name: 'defaultValue',
        type: 'string',
        default: "''",
        description: 'Valor inicial en modo no controlado.',
      },
      {
        name: 'onValueChange',
        type: '(value: string) => void',
        default: '—',
        description: 'Callback al seleccionar una opción.',
      },
      {
        name: 'placeholder',
        type: 'string',
        default: "'Selecciona…'",
        description: 'Texto cuando no hay selección.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Deshabilita el control.',
      },
      {
        name: 'aria-label',
        type: 'string',
        default: '—',
        description: 'Etiqueta accesible del combobox.',
      },
      {
        name: 'className',
        type: 'string',
        default: '—',
        description: 'Clases extra para el contenedor raíz.',
      },
    ],
    output:
      'onValueChange emite el `value` (string) de la opción elegida. En modo no controlado el estado se gestiona internamente a partir de defaultValue.',
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    category: 'inputs',
    preview: DatePickerPreview,
    slots: [
      {
        name: 'icon',
        type: 'React.ReactNode',
        output: 'Icono del campo (indicador a la derecha). Se renderiza dentro de un <span> con color text-muted-foreground.',
        default: 'SVG de calendario inline (sin dependencias)',
      },
      {
        name: 'prevIcon',
        type: 'React.ReactNode',
        output: 'Contenido del botón "mes anterior" en la cabecera del calendario.',
        default: '‹',
      },
      {
        name: 'nextIcon',
        type: 'React.ReactNode',
        output: 'Contenido del botón "mes siguiente" en la cabecera del calendario.',
        default: '›',
      },
    ],
    code: `import { useState } from "react";
import { DatePicker } from "@ailu-ui/react";
// Los slots aceptan cualquier nodo: un icono de librería, un SVG o texto.
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

export function Example() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <DatePicker
      label="Fecha de inscripción"
      value={value}
      onValueChange={setValue}
      placeholder="Elige una fecha"
      // Slots de icono (opcionales). Si se omiten, usa los de por defecto.
      icon={<Calendar size={16} />}
      prevIcon={<ChevronLeft size={16} />}
      nextIcon={<ChevronRight size={16} />}
    />
  );
}

// onValueChange devuelve la fecha como string ISO "YYYY-MM-DD" (o null al limpiar).
// Ej: "2026-07-24"`,
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'display',
    preview: CardPreview,
    code: `import { Button, Card } from "@ailu-ui/react";

export function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Plan Premium</Card.Title>
        <Card.Description>Acceso ilimitado a todas las clases.</Card.Description>
      </Card.Header>
      <Card.Content>Incluye boxeo, MMA, CrossFit y yoga.</Card.Content>
      <Card.Footer className="justify-end gap-2">
        <Button variant="outline" size="sm">Detalles</Button>
        <Button size="sm">Contratar</Button>
      </Card.Footer>
    </Card>
  );
}`,
    examples: cardExamples,
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'display',
    preview: BadgePreview,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function Example() {
  return (
    <Badge.Anchor>
      <Avatar fallback="AV" size="lg" />
      <Badge variant="primary" color="danger">5</Badge>
    </Badge.Anchor>
  );
}`,
    examples: badgeExamples,
  },
  {
    slug: 'chip',
    name: 'Chip',
    category: 'display',
    preview: ChipPreview,
    code: `import { Chip } from "@ailu-ui/react";

export function Example() {
  return <Chip>Etiqueta</Chip>;
}`,
    examples: chipExamples,
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'display',
    preview: AvatarPreview,
    code: `import { Avatar } from "@ailu-ui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm" fallback="AL" />
      <Avatar size="md" fallback="MJ" />
      <Avatar size="lg" src="https://i.pravatar.cc/120?img=12" alt="Socio" />
    </div>
  );
}`,
    examples: avatarExamples,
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
} from "@ailu-ui/react";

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
} from "@ailu-ui/react";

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
    code: `import { DataTable, type DataTableColumn } from "@ailu-ui/react";
import { Badge } from "@ailu-ui/react";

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
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ailu-ui/react";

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
} from "@ailu-ui/react";
import { Button } from "@ailu-ui/react";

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
    code: `import { Alert, AlertDescription, AlertTitle } from "@ailu-ui/react";

export function Example() {
  return (
    <Alert variant="success">
      <AlertTitle>Pago confirmado</AlertTitle>
      <AlertDescription>Tu membresía se renovó correctamente.</AlertDescription>
    </Alert>
  );
}`,
    examples: alertExamples,
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'feedback',
    preview: ToastPreview,
    code: `import { ToastProvider, useToast } from "@ailu-ui/react";
import { Button } from "@ailu-ui/react";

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
    code: `import { Progress } from "@ailu-ui/react";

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
} from "@ailu-ui/react";
import { Button } from "@ailu-ui/react";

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
    code: `import { Tooltip } from "@ailu-ui/react";
import { Button } from "@ailu-ui/react";

export function Example() {
  return (
    <Tooltip content="Próxima clase: 18:00" side="top">
      <Button variant="outline">Pasa el cursor</Button>
    </Tooltip>
  );
}`,
  },
];
