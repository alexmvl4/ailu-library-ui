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
import { CardDoublePreview } from '@/components/previews/CardDoublePreview';
import { CalendarPreview } from '@/components/previews/CalendarPreview';
import { CloseButtonPreview } from '@/components/previews/CloseButtonPreview';
import { DrawerPreview } from '@/components/previews/DrawerPreview';
import { FormPreview } from '@/components/previews/FormPreview';
import { PaginationPreview } from '@/components/previews/PaginationPreview';
import { RangeCalendarPreview } from '@/components/previews/RangeCalendarPreview';
import { SkeletonPreview } from '@/components/previews/SkeletonPreview';
import { SliderPreview } from '@/components/previews/SliderPreview';
import { SpinnerPreview } from '@/components/previews/SpinnerPreview';
import { TagPreview } from '@/components/previews/TagPreview';
import { TimeInputPreview } from '@/components/previews/TimeInputPreview';
import { AbbreviateNumberPreview } from '@/components/previews/AbbreviateNumberPreview';
import { ActionLinkPreview } from '@/components/previews/ActionLinkPreview';
import { AdaptiveCardPreview } from '@/components/previews/AdaptiveCardPreview';
import { AffixPreview } from '@/components/previews/AffixPreview';
import { AuthorityCheckPreview } from '@/components/previews/AuthorityCheckPreview';
import { AutoCompletePreview } from '@/components/previews/AutoCompletePreview';
import { CalendarViewPreview } from '@/components/previews/CalendarViewPreview';
import { ChartPreview } from '@/components/previews/ChartPreview';
import { ConfirmDialogPreview } from '@/components/previews/ConfirmDialogPreview';
import { ContainerPreview } from '@/components/previews/ContainerPreview';
import { CustomFormatInputPreview } from '@/components/previews/CustomFormatInputPreview';
import { DebounceInputPreview } from '@/components/previews/DebounceInputPreview';
import { DoubleSidedImagePreview } from '@/components/previews/DoubleSidedImagePreview';
import { EllipsisButtonPreview } from '@/components/previews/EllipsisButtonPreview';
import { GrowShrinkValuePreview } from '@/components/previews/GrowShrinkValuePreview';
import { IconTextPreview } from '@/components/previews/IconTextPreview';
import { LoadersPreview } from '@/components/previews/LoadersPreview';
import { LoadingPreview } from '@/components/previews/LoadingPreview';
import { MasonryPreview } from '@/components/previews/MasonryPreview';
import { NavTogglePreview } from '@/components/previews/NavTogglePreview';
import { NotFoundPreview } from '@/components/previews/NotFoundPreview';
import { NumericInputPreview } from '@/components/previews/NumericInputPreview';
import { OtpInputPreview } from '@/components/previews/OtpInputPreview';
import { PasswordInputPreview } from '@/components/previews/PasswordInputPreview';
import { PatternInputPreview } from '@/components/previews/PatternInputPreview';
import { PresetSegmentItemOptionPreview } from '@/components/previews/PresetSegmentItemOptionPreview';
import { StickyFooterPreview } from '@/components/previews/StickyFooterPreview';
import { ToggleDrawerPreview } from '@/components/previews/ToggleDrawerPreview';
import { UsersAvatarGroupPreview } from '@/components/previews/UsersAvatarGroupPreview';
import { CarouselPreview } from '@/components/previews/CarouselPreview';
import { ConfigProviderPreview } from '@/components/previews/ConfigProviderPreview';
import { ScrollBarPreview } from '@/components/previews/ScrollBarPreview';
import { SegmentPreview } from '@/components/previews/SegmentPreview';
import { StatusIconPreview } from '@/components/previews/StatusIconPreview';
import { StepsPreview } from '@/components/previews/StepsPreview';
import { TimelinePreview } from '@/components/previews/TimelinePreview';
import { UploadPreview } from '@/components/previews/UploadPreview';
import { AdminShellHeaderExtrasPreview } from '@/components/previews/AdminShellHeaderExtrasPreview';
import { AdminViewSwitcherPreview } from '@/components/previews/AdminViewSwitcherPreview';
import { CardShellPreview } from '@/components/previews/CardShellPreview';
import { ConfirmActionDialogPreview } from '@/components/previews/ConfirmActionDialogPreview';
import { DestructiveActionDialogPreview } from '@/components/previews/DestructiveActionDialogPreview';
import { DestructiveButtonPreview } from '@/components/previews/DestructiveButtonPreview';
import { EcmeShellPreview } from '@/components/previews/EcmeShellPreview';
import { EntityAutoCompletePreview } from '@/components/previews/EntityAutoCompletePreview';
import { FlagIconPreview } from '@/components/previews/FlagIconPreview';
import { FsCalendarPreview } from '@/components/previews/FsCalendarPreview';
import { FsChartPreview } from '@/components/previews/FsChartPreview';
import { GymGraceBannerPreview } from '@/components/previews/GymGraceBannerPreview';
import { IconButtonPreview } from '@/components/previews/IconButtonPreview';
import { ModalShellPreview } from '@/components/previews/ModalShellPreview';
import { PlatformShellContextPreview } from '@/components/previews/PlatformShellContextPreview';
import { QueryErrorStatePreview } from '@/components/previews/QueryErrorStatePreview';
import { RowActionsMenuPreview } from '@/components/previews/RowActionsMenuPreview';
import { SideNavUserFooterPreview } from '@/components/previews/SideNavUserFooterPreview';
import { StatusTagPreview } from '@/components/previews/StatusTagPreview';
import { SubmitStatusOverlayPreview } from '@/components/previews/SubmitStatusOverlayPreview';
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
  'card-double': 'Tarjeta anidada: el body es a su vez una tarjeta.',
  spinner: 'Indicador de carga para estados pendientes.',
  skeleton: 'Placeholder que reserva el espacio del contenido mientras carga.',
  'close-button': 'Botón de cierre para overlays, tags y mensajes descartables.',
  slider: 'Selección de un valor o un rango dentro de una escala continua.',
  pagination: 'Navegación entre páginas de un listado largo.',
  'time-input': 'Campo de hora con segmentos editables y teclado.',
  tag: 'Grupo de etiquetas seleccionables y descartables.',
  form: 'Formulario con validación y foco al primer campo inválido.',
  drawer: 'Panel deslizante anclado a un borde de la pantalla.',
  calendar: 'Calendario de selección de fecha, simple o múltiple.',
  'range-calendar': 'Calendario de selección de un rango de fechas.',
  'scroll-bar': 'Contenedor con scroll que difumina los bordes con contenido oculto.',
  segment: 'Control segmentado de opciones excluyentes en un mismo carril.',
  steps: 'Indicador de progreso por pasos en un flujo de varias etapas.',
  timeline: 'Secuencia cronológica de eventos sobre un eje vertical.',
  upload: 'Zona de carga de archivos con arrastrar y soltar y lista de adjuntos.',
  carousel: 'Carrusel de diapositivas con teclado, autoplay y puntos.',
  'status-icon': 'Icono circular de estado para listados y filas de tabla.',
  'config-provider': 'Provee tema, locale y tokens a los componentes de la librería.',
  'icon-button': 'Botón de solo icono, con nombre accesible obligatorio.',
  'destructive-button': 'Botón para acciones que destruyen datos.',
  'status-tag': 'Etiqueta de estado operativo con color derivado del estado.',
  'flag-icon': 'Bandera de país a partir de su código ISO.',
  'card-shell': 'Tarjeta de sección con encabezado, acciones y estados de carga.',
  'modal-shell': 'Modal con encabezado, cuerpo y pie de botones ya montados.',
  'confirm-action-dialog': 'Confirmación de una acción reversible.',
  'destructive-action-dialog': 'Confirmación reforzada de una acción irreversible.',
  'query-error-state': 'Estado de error de una consulta de datos, con reintento.',
  'submit-status-overlay': 'Velo de progreso sobre un formulario durante el envío.',
  'gym-grace-banner': 'Aviso del periodo de gracia de una membresía vencida.',
  'row-actions-menu': 'Menú de acciones de una fila de tabla.',
  'entity-autocomplete': 'Buscador de entidades con sugerencias y búsqueda remota.',
  'platform-shell-context': 'Estado compartido del shell: barra lateral, usuario y vista activa.',
  'ecme-shell': 'Shell de la plataforma: barra lateral, encabezado y contenido.',
  'admin-shell-header-extras': 'Zona derecha del encabezado: acciones rápidas y usuario.',
  'admin-view-switcher': 'Selector de la vista activa del panel.',
  'side-nav-user-footer': 'Bloque de usuario al pie de la barra lateral.',
  'fs-calendar': 'Agenda de mes o semana con los eventos de cada día.',
  'fs-chart': 'Gráfico de líneas, áreas o barras dibujado en SVG.',
  'abbreviate-number': 'Número abreviado a su unidad más grande (12 400 → 12.4K).',
  'action-link': 'Enlace de acción dentro del contenido, interno o externo.',
  'adaptive-card': 'Tarjeta que puede renunciar a su propia superficie.',
  affix: 'Fija su contenido al llegar al borde de la ventana.',
  'authority-check': 'Renderiza sus hijos solo si el usuario tiene permiso.',
  'auto-complete': 'Campo de texto libre con sugerencias.',
  'calendar-view': 'Calendario compacto de panel con puntos de actividad.',
  chart: 'Gráficos de proporción: donut, tarta, radial y sparkline.',
  'confirm-dialog': 'Diálogo de confirmación controlado desde fuera.',
  container: 'Centra el contenido con un ancho máximo coherente.',
  'custom-format-input': 'Campo que se muestra formateado y se emite crudo.',
  'debounce-input': 'Campo que retrasa la notificación de sus cambios.',
  'double-sided-image': 'Imagen que cambia según el tema activo.',
  'ellipsis-button': 'Botón de «más opciones» con los tres puntos.',
  'grow-shrink-value': 'Variación de una métrica, con flecha y color.',
  'icon-text': 'Texto acompañado de un icono alineado.',
  loaders: 'Colección de indicadores: puntos, barra y esqueletos.',
  loading: 'Envuelve contenido y muestra un indicador mientras carga.',
  masonry: 'Rejilla de altura irregular en columnas.',
  'nav-toggle': 'Botón de apertura de la navegación lateral.',
  'not-found': 'Pantalla de recurso inexistente (404).',
  'numeric-input': 'Campo numérico con separadores, prefijo y sufijo.',
  'otp-input': 'Código de un solo uso, con una casilla por carácter.',
  'password-input': 'Contraseña con alternador de visibilidad y medidor.',
  'pattern-input': 'Campo con máscara de formato (teléfono, RFC, tarjeta).',
  'preset-segment-item-option': 'Tarjeta-opción seleccionable para planes o presets.',
  'sticky-footer': 'Pie fijo para barras de acciones de formularios largos.',
  'toggle-drawer': 'Drawer con su disparador ya cableado.',
  'users-avatar-group': 'Grupo de avatares de usuarios, con nombre en tooltip.',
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
        name: 'isDisabled',
        type: 'boolean',
        default: 'false',
        description:
          'Deshabilita el control. `disabled` sigue aceptándose como alias retrocompatible.',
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
    slug: 'card-double',
    name: 'CardDouble',
    category: 'display',
    preview: CardDoublePreview,
    code: `import { Button, CardDouble } from "@ailu-ui/react";

export function Example() {
  return (
    <CardDouble className="w-full max-w-sm">
      <CardDouble.Header>
        <CardDouble.Title>Plan Premium</CardDouble.Title>
        <CardDouble.Description>Acceso ilimitado a todas las clases.</CardDouble.Description>
      </CardDouble.Header>

      {/* El body es una segunda tarjeta anidada. */}
      <CardDouble.Body>
        <CardDouble.Title>Incluye</CardDouble.Title>
        <CardDouble.Description>Boxeo, MMA, CrossFit y yoga.</CardDouble.Description>
      </CardDouble.Body>

      <CardDouble.Footer className="justify-end gap-2">
        <Button variant="outline" size="sm">Detalles</Button>
        <Button size="sm">Contratar</Button>
      </CardDouble.Footer>
    </CardDouble>
  );
}

// La tarjeta interna toma el nivel contiguo al de la externa.
// Para fijarlo a mano: <CardDouble innerVariant="tertiary"> o <CardDouble.Body variant="tertiary">`,
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'feedback',
    preview: SpinnerPreview,
    code: `import { Spinner } from "@ailu-ui/react";

export function Example() {
  return <Spinner size="md" color="accent" label="Cargando" />;
}`,
    props: [
      { name: 'size', type: `'sm' | 'md' | 'lg' | 'xl'`, default: `'md'`, description: 'Tamaño del indicador.' },
      { name: 'color', type: `'current' | 'accent' | 'success' | 'warning' | 'danger'`, default: `'accent'`, description: '`current` hereda el color del texto contenedor.' },
      { name: 'label', type: 'string', default: '—', description: 'Nombre accesible. Sin él el spinner se marca como decorativo.' },
    ],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'feedback',
    preview: SkeletonPreview,
    code: `import { Skeleton } from "@ailu-ui/react";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}`,
    props: [
      { name: 'animationType', type: `'shimmer' | 'pulse' | 'none'`, default: `'shimmer'`, description: 'Animación del placeholder. Se anula con prefers-reduced-motion.' },
      { name: 'className', type: 'string', default: '—', description: 'Forma y tamaño del bloque: el componente no impone ninguno.' },
    ],
  },
  {
    slug: 'close-button',
    name: 'CloseButton',
    category: 'inputs',
    preview: CloseButtonPreview,
    code: `import { CloseButton } from "@ailu-ui/react";

export function Example() {
  return <CloseButton onPress={() => console.log("cerrar")} />;
}`,
    props: [
      { name: 'onPress', type: '(e: MouseEvent) => void', default: '—', description: 'Se dispara al pulsar.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deshabilita el botón.' },
      { name: 'children', type: 'ReactNode | (state) => ReactNode', default: '<CloseIcon />', description: 'Icono personalizado o función con el estado de interacción.' },
    ],
    output: 'Lleva aria-label="Cerrar" por defecto: al no tener texto visible, sin él quedaría sin nombre accesible.',
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'inputs',
    preview: SliderPreview,
    code: `import { Slider } from "@ailu-ui/react";

export function Example() {
  return (
    <Slider defaultValue={70} minValue={40} maxValue={140} aria-label="Peso">
      <Slider.Output />
      <Slider.Track>
        <Slider.Fill />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}

// Para un rango, pasa un array y renderiza un Thumb por índice:
// <Slider defaultValue={[20, 60]}> … <Slider.Thumb index={0} /><Slider.Thumb index={1} />`,
    props: [
      { name: 'value / defaultValue', type: 'number | number[]', default: '—', description: 'Un array activa el modo rango.' },
      { name: 'onChange', type: '(value: number | number[]) => void', default: '—', description: 'Se dispara en cada paso.' },
      { name: 'onChangeEnd', type: '(value: number | number[]) => void', default: '—', description: 'Solo al soltar el pulsador.' },
      { name: 'minValue / maxValue', type: 'number', default: '0 / 100', description: 'Extremos de la escala.' },
      { name: 'step', type: 'number', default: '1', description: 'Incremento entre valores válidos.' },
      { name: 'formatOptions', type: 'Intl.NumberFormatOptions', default: '—', description: 'Formato de Slider.Output (moneda, unidad, porcentaje…).' },
      { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Eje del carril.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Bloquea arrastre y teclado.' },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'navigation',
    preview: PaginationPreview,
    code: `import { Pagination } from "@ailu-ui/react";

export function Example() {
  return (
    <Pagination>
      <Pagination.Summary>Mostrando 1–10 de 120</Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item><Pagination.Previous /></Pagination.Item>
        <Pagination.Item><Pagination.Link isActive>1</Pagination.Link></Pagination.Item>
        <Pagination.Item><Pagination.Link>2</Pagination.Link></Pagination.Item>
        <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
        <Pagination.Item><Pagination.Link>12</Pagination.Link></Pagination.Item>
        <Pagination.Item><Pagination.Next /></Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
    props: [
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño de los elementos. Se hereda por contexto.' },
      { name: 'Link.isActive', type: 'boolean', default: 'false', description: 'Marca la página actual y aplica aria-current="page".' },
      { name: 'Link.onPress', type: '(e: MouseEvent) => void', default: '—', description: 'Cambio de página.' },
    ],
    output: 'Componible: el consumidor decide qué números mostrar y dónde cortar con elipsis.',
  },
  {
    slug: 'time-input',
    name: 'TimeInput',
    category: 'inputs',
    preview: TimeInputPreview,
    code: `import { TimeInput } from "@ailu-ui/react";

export function Example() {
  return (
    <TimeInput
      label="Hora de la clase"
      defaultValue="07:30"
      onValueChange={(v) => console.log(v)}
    />
  );
}

// El valor emitido siempre es 24h ("HH:mm"), incluso con hourCycle={12}.`,
    props: [
      { name: 'value / defaultValue', type: `string | null`, default: '—', description: 'Hora en formato 24 h `HH:mm` (o `HH:mm:ss`).' },
      { name: 'onValueChange', type: '(value: string | null) => void', default: '—', description: 'Emite null mientras falte hora o minuto.' },
      { name: 'hourCycle', type: '12 | 24', default: '24', description: 'Solo afecta a la presentación; el valor emitido es siempre 24 h.' },
      { name: 'withSeconds', type: 'boolean', default: 'false', description: 'Añade el segmento de segundos.' },
      { name: 'minValue / maxValue', type: 'string', default: '—', description: 'Límites de hora seleccionable.' },
      { name: 'isInvalid / errorMessage', type: 'boolean / string', default: '—', description: 'Estado de validación y mensaje.' },
    ],
    output: 'Usa strings `HH:mm` como el DatePicker de esta librería, en vez de los tipos de @internationalized/date.',
  },
  {
    slug: 'tag',
    name: 'Tag',
    category: 'display',
    preview: TagPreview,
    code: `import { TagGroup } from "@ailu-ui/react";

export function Example() {
  return (
    <TagGroup label="Disciplinas" selectionMode="multiple">
      <TagGroup.List>
        <TagGroup.Tag id="boxeo">Boxeo</TagGroup.Tag>
        <TagGroup.Tag id="mma">MMA</TagGroup.Tag>
        <TagGroup.Tag id="yoga">Yoga</TagGroup.Tag>
      </TagGroup.List>
    </TagGroup>
  );
}

// Con onRemove en el grupo, cada tag muestra su botón de quitar.`,
    props: [
      { name: 'selectionMode', type: `'none' | 'single' | 'multiple'`, default: `'none'`, description: 'Tipo de selección permitida.' },
      { name: 'selectedKeys / defaultSelectedKeys', type: 'Iterable<string>', default: '—', description: 'Selección controlada o inicial.' },
      { name: 'onSelectionChange', type: '(keys: Set<string>) => void', default: '—', description: 'Cambio de selección.' },
      { name: 'onRemove', type: '(keys: Set<string>) => void', default: '—', description: 'Al definirlo, cada tag muestra su botón de quitar.' },
      { name: 'size / variant', type: `'sm' | 'md' | 'lg' / 'default' | 'surface'`, default: `'md' / 'default'`, description: 'Se heredan por contexto; no se fijan en cada Tag.' },
      { name: 'disabledKeys', type: 'Iterable<string>', default: '—', description: 'Tags no interactivos.' },
    ],
    output: 'A diferencia de Chip —presentacional— el TagGroup gestiona selección y navegación con flechas entre sus miembros.',
  },
  {
    slug: 'form',
    name: 'Form',
    category: 'inputs',
    preview: FormPreview,
    code: `import { Button, Description, FieldError, Form, Input, Label } from "@ailu-ui/react";

export function Example() {
  return (
    <Form validationBehavior="aria" onSubmit={(e) => e.preventDefault()}>
      <Label htmlFor="correo" isRequired>Correo</Label>
      <Input id="correo" name="correo" type="email" />
      <Description>Le enviaremos la confirmación.</Description>
      <FieldError name="correo" />
      <Button type="submit">Registrar</Button>
    </Form>
  );
}`,
    props: [
      { name: 'validationBehavior', type: `'native' | 'aria'`, default: `'native'`, description: '`native` bloquea el envío con la validación del navegador; `aria` no lo bloquea.' },
      { name: 'validationErrors', type: 'Record<string, string | string[]>', default: '—', description: 'Errores de servidor por `name`. Se limpian al editar el campo.' },
      { name: 'onInvalid', type: '(e: FormEvent) => void', default: '—', description: 'Por defecto enfoca el primer campo inválido; cancelable con preventDefault().' },
    ],
    output: 'Exporta además Label, Description, FieldError y el hook useFormError(name).',
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: 'overlay',
    preview: DrawerPreview,
    code: `import {
  Button, Drawer, DrawerBody, DrawerClose, DrawerContent,
  DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@ailu-ui/react";

export function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Ver socio</Button>
      </DrawerTrigger>
      <DrawerContent placement="right">
        <DrawerHeader>
          <DrawerTitle>Detalle del socio</DrawerTitle>
          <DrawerDescription>Membresía Premium.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>12 asistencias este mes.</DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="outline">Cerrar</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,
    props: [
      { name: 'placement', type: `'top' | 'bottom' | 'left' | 'right'`, default: `'bottom'`, description: 'Borde desde el que entra el panel.' },
      { name: 'backdrop', type: `'opaque' | 'blur' | 'transparent'`, default: `'opaque'`, description: 'Estilo del velo de fondo.' },
      { name: 'isDismissable', type: 'boolean', default: 'true', description: 'Permite cerrar pulsando el velo.' },
      { name: 'isKeyboardDismissDisabled', type: 'boolean', default: 'false', description: 'Desactiva el cierre con Escape.' },
      { name: 'isOpen / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', default: '—', description: 'Control del estado de apertura.' },
    ],
    output: 'Atrapa el foco mientras está abierto y lo devuelve al trigger al cerrar. Anima con la misma curva que Dialog.',
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: 'inputs',
    preview: CalendarPreview,
    code: `import { Calendar } from "@ailu-ui/react";

export function Example() {
  return (
    <Calendar
      defaultValue="2026-08-12"
      onChange={(v) => console.log(v)}
      aria-label="Fecha de la clase"
    />
  );
}

// selectionMode="multiple" acepta y emite un array de fechas ISO.`,
    props: [
      { name: 'selectionMode', type: `'single' | 'multiple'`, default: `'single'`, description: 'Una o varias fechas.' },
      { name: 'value / defaultValue', type: 'string | string[] | null', default: '—', description: 'Fecha(s) ISO `YYYY-MM-DD`.' },
      { name: 'onChange', type: '(value: string | string[] | null) => void', default: '—', description: 'Cambio de selección.' },
      { name: 'minValue / maxValue', type: 'string', default: '—', description: 'Límites seleccionables.' },
      { name: 'isDateUnavailable', type: '(date: string) => boolean', default: '—', description: 'Marca fechas no disponibles (festivos, agenda llena…).' },
      { name: 'firstDayOfWeek', type: `'sun' | 'mon'`, default: `'mon'`, description: 'Primer día de la semana.' },
      { name: 'isReadOnly / isDisabled / isInvalid', type: 'boolean', default: 'false', description: 'Estados del calendario.' },
      { name: 'locale', type: 'string', default: `'es-MX'`, description: 'Locale para el encabezado de mes.' },
    ],
    output: 'Volver a pulsar la fecha ya seleccionada la deselecciona.',
  },
  {
    slug: 'range-calendar',
    name: 'RangeCalendar',
    category: 'inputs',
    preview: RangeCalendarPreview,
    code: `import { RangeCalendar } from "@ailu-ui/react";

export function Example() {
  return (
    <RangeCalendar
      defaultValue={{ start: "2026-08-10", end: "2026-08-18" }}
      onChange={(r) => console.log(r.start, r.end)}
      aria-label="Periodo de la membresía"
    />
  );
}`,
    props: [
      { name: 'value / defaultValue', type: '{ start: string | null; end: string | null }', default: '—', description: 'Rango de fechas ISO.' },
      { name: 'onChange', type: '(value: CalendarRange) => void', default: '—', description: 'Se emite con el primer clic (end en null) y de nuevo al cerrar el rango.' },
      { name: 'minValue / maxValue', type: 'string', default: '—', description: 'Límites seleccionables.' },
      { name: 'isDateUnavailable', type: '(date: string) => boolean', default: '—', description: 'Marca fechas no disponibles.' },
      { name: 'firstDayOfWeek', type: `'sun' | 'mon'`, default: `'mon'`, description: 'Primer día de la semana.' },
    ],
    output: 'El segundo clic puede caer antes del primero: los extremos se ordenan solos. Al pasar el cursor se previsualiza el tramo.',
  },
  {
    slug: 'segment',
    name: 'Segment',
    category: 'navigation',
    preview: SegmentPreview,
    code: `import { Segment } from "@ailu-ui/react";

export function Example() {
  return (
    <Segment defaultSelectedKeys={["semana"]} disallowEmptySelection aria-label="Rango">
      <Segment.Item id="dia">Día</Segment.Item>
      <Segment.Item id="semana">Semana</Segment.Item>
      <Segment.Item id="mes">Mes</Segment.Item>
    </Segment>
  );
}`,
    props: [
      { name: 'selectionMode', type: `'single' | 'multiple'`, default: `'single'`, description: 'Una o varias opciones activas.' },
      { name: 'selectedKeys / defaultSelectedKeys', type: 'Iterable<string>', default: '—', description: 'Selección controlada o inicial.' },
      { name: 'onSelectionChange', type: '(keys: Set<string>) => void', default: '—', description: 'Cambio de selección.' },
      { name: 'disallowEmptySelection', type: 'boolean', default: 'false', description: 'Impide dejar el grupo sin ninguna opción activa.' },
      { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Dirección del grupo y de las flechas del teclado.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Se propaga por contexto a los items.' },
      { name: 'isDetached', type: 'boolean', default: 'false', description: 'Separa los botones en vez de agruparlos en un carril continuo.' },
      { name: 'fullWidth / isDisabled', type: 'boolean', default: 'false', description: 'Ancho completo y desactivación del grupo.' },
    ],
    output: 'Equivale al ToggleButtonGroup de HeroUI. Frente a Tabs, no hay paneles asociados: solo emite la selección.',
  },
  {
    slug: 'steps',
    name: 'Steps',
    category: 'navigation',
    preview: StepsPreview,
    code: `import { Steps } from "@ailu-ui/react";

export function Example() {
  return (
    <Steps current={1}>
      <Steps.Item title="Datos" description="Nombre y contacto" />
      <Steps.Item title="Plan" description="Elige la membresía" />
      <Steps.Item title="Pago" description="Método y factura" />
    </Steps>
  );
}`,
    props: [
      { name: 'current', type: 'number', default: '0', description: 'Índice del paso actual, base 0.' },
      { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Disposición de la secuencia.' },
      { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño de los marcadores.' },
      { name: 'onStepChange', type: '(index: number) => void', default: '—', description: 'Al definirlo, los pasos completados se vuelven pulsables.' },
      { name: 'Item.title / description / icon', type: 'ReactNode', default: '—', description: 'Contenido de cada paso. El icono sustituye al número o al check.' },
    ],
    output: 'El índice de cada paso se deriva de su posición entre los hijos: no hay que numerarlos a mano.',
  },
  {
    slug: 'timeline',
    name: 'Timeline',
    category: 'display',
    preview: TimelinePreview,
    code: `import { Timeline } from "@ailu-ui/react";

export function Example() {
  return (
    <Timeline>
      <Timeline.Item time="Hoy, 07:15" title="Check-in en recepción" color="accent" />
      <Timeline.Item time="Ayer" title="Pago de membresía" color="success" />
      <Timeline.Item time="01 jul" title="Alta como socio" color="default" />
    </Timeline>
  );
}`,
    props: [
      { name: 'align', type: `'left' | 'alternate'`, default: `'left'`, description: 'Eje a la izquierda o entradas alternando a ambos lados.' },
      { name: 'Item.title / description / time', type: 'ReactNode', default: '—', description: 'Contenido de la entrada.' },
      { name: 'Item.color', type: `'default' | 'accent' | 'success' | 'warning' | 'danger'`, default: `'accent'`, description: 'Color del punto.' },
      { name: 'Item.icon', type: 'ReactNode', default: '—', description: 'Sustituye el punto por un marcador con icono.' },
    ],
    output: 'Frente a Steps —que mide progreso y tiene un paso actual— Timeline solo narra hechos ya ocurridos.',
  },
  {
    slug: 'upload',
    name: 'Upload',
    category: 'inputs',
    preview: UploadPreview,
    code: `import { Upload, type UploadFile } from "@ailu-ui/react";
import { useState } from "react";

export function Example() {
  const [files, setFiles] = useState<UploadFile[]>([]);

  return (
    <Upload
      multiple
      maxSize={5 * 1024 * 1024}
      value={files}
      onChange={setFiles}
      onFilesAdded={(nuevos) => {
        // Sube cada archivo y actualiza su status/progress en la lista.
      }}
      description="PDF, JPG o PNG · hasta 5 MB"
    />
  );
}`,
    props: [
      { name: 'value / defaultValue', type: 'UploadFile[]', default: '[]', description: 'Lista de adjuntos con su estado.' },
      { name: 'onChange', type: '(files: UploadFile[]) => void', default: '—', description: 'Cambios en la lista (añadir o quitar).' },
      { name: 'onFilesAdded', type: '(files: File[]) => void', default: '—', description: 'Solo los archivos recién aceptados. Aquí arranca la subida.' },
      { name: 'accept / multiple', type: 'string / boolean', default: '— / false', description: 'Tipos admitidos y selección múltiple.' },
      { name: 'maxSize / maxFiles', type: 'number', default: '—', description: 'Límites de validación; lo rechazado se avisa bajo la zona.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Bloquea la zona y los botones de quitar.' },
    ],
    output: 'El componente no sube nada: gestiona selección, validación y estado visual, y deja la transferencia al consumidor.',
  },
  {
    slug: 'carousel',
    name: 'Carousel',
    category: 'display',
    preview: CarouselPreview,
    code: `import { Carousel } from "@ailu-ui/react";

export function Example() {
  return (
    <Carousel slidesPerView={2} loop aria-label="Clases">
      <Carousel.Content>
        <div>Boxeo</div>
        <div>MMA</div>
        <div>BJJ</div>
      </Carousel.Content>
      <Carousel.Previous />
      <Carousel.Next />
      <Carousel.Dots />
    </Carousel>
  );
}`,
    props: [
      { name: 'index / defaultIndex', type: 'number', default: '0', description: 'Posición visible, controlada o inicial.' },
      { name: 'onIndexChange', type: '(index: number) => void', default: '—', description: 'Cambio de posición.' },
      { name: 'slidesPerView', type: 'number', default: '1', description: 'Diapositivas visibles a la vez.' },
      { name: 'loop', type: 'boolean', default: 'false', description: 'Vuelve al principio al pasar del último.' },
      { name: 'autoPlay', type: 'number', default: '0', description: 'Milisegundos entre avances. Se pausa con el puntero encima o el foco dentro.' },
    ],
    output: 'Se desplaza con transform sobre la pista, no con scroll nativo: la posición es determinista y no depende del snap del navegador.',
  },
  {
    slug: 'scroll-bar',
    name: 'ScrollBar',
    category: 'display',
    preview: ScrollBarPreview,
    code: `import { ScrollBar } from "@ailu-ui/react";

export function Example() {
  return (
    <ScrollBar className="h-40" size={32}>
      <ul>{/* contenido largo */}</ul>
    </ScrollBar>
  );
}`,
    props: [
      { name: 'orientation', type: `'vertical' | 'horizontal'`, default: `'vertical'`, description: 'Dirección del scroll.' },
      { name: 'size', type: 'number', default: '40', description: 'Tamaño del degradado en píxeles.' },
      { name: 'offset', type: 'number', default: '0', description: 'Margen de scroll antes de mostrar la sombra.' },
      { name: 'hideScrollBar', type: 'boolean', default: 'false', description: 'Oculta la barra nativa y deja solo las sombras.' },
      { name: 'visibility', type: `'auto' | 'both' | 'top' | 'bottom' | 'left' | 'right' | 'none'`, default: `'auto'`, description: 'Fuerza qué sombras se ven; auto las deduce de la posición.' },
      { name: 'onVisibilityChange', type: '(v: ScrollBarVisibility) => void', default: '—', description: 'Notifica el cambio de sombras visibles.' },
    ],
    output: 'Equivale al ScrollShadow de HeroUI. Usa mask-image sobre el contenedor, así que funciona sobre cualquier fondo sin replicarlo.',
  },
  {
    slug: 'status-icon',
    name: 'StatusIcon',
    category: 'feedback',
    preview: StatusIconPreview,
    code: `import { StatusIcon } from "@ailu-ui/react";

export function Example() {
  return <StatusIcon status="success" variant="soft" label="Pago confirmado" />;
}`,
    props: [
      { name: 'status', type: `'success' | 'warning' | 'danger' | 'info' | 'neutral'`, default: `'info'`, description: 'Estado representado.' },
      { name: 'variant', type: `'soft' | 'solid' | 'plain'`, default: `'soft'`, description: 'Relleno del círculo.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño del icono.' },
      { name: 'icon', type: 'ReactNode', default: '—', description: 'Sustituye al glifo por defecto del estado.' },
      { name: 'label', type: 'string', default: '—', description: 'Texto para lectores. Sin él el icono se marca decorativo.' },
    ],
    output: 'Frente a Alert —un bloque de mensaje— comunica solo el estado, pensado para repetirse en poco espacio.',
  },
  {
    slug: 'config-provider',
    name: 'ConfigProvider',
    category: 'display',
    preview: ConfigProviderPreview,
    code: `import { ConfigProvider, useConfig } from "@ailu-ui/react";

export function App() {
  return (
    <ConfigProvider defaultTheme="system" locale="es-MX" accentColor="#465FFF">
      {/* toda la app */}
    </ConfigProvider>
  );
}

// En cualquier componente:
// const { theme, resolvedTheme, setTheme, locale } = useConfig();`,
    props: [
      { name: 'theme / defaultTheme', type: `'light' | 'dark' | 'system'`, default: `'system'`, description: 'Tema controlado o inicial. `system` sigue la preferencia del SO.' },
      { name: 'onThemeChange', type: '(theme: ThemeMode) => void', default: '—', description: 'Cambio de tema.' },
      { name: 'locale', type: 'string', default: `'es-MX'`, description: 'Locale para fechas, horas y números.' },
      { name: 'radius / accentColor', type: 'string', default: '—', description: 'Sobrescriben los tokens --radius y --primary.' },
      { name: 'disableAnimations', type: 'boolean', default: 'false', description: 'Desactiva las animaciones de la librería.' },
      { name: 'target', type: `'root' | 'self'`, default: `'root'`, description: '`root` escribe en <html>; `self` acota los tokens a su subárbol.' },
    ],
    output: 'Escribe data-theme y las variables CSS en el DOM en vez de repartirlas por contexto: los estilos las heredan sin que cada componente las lea.',
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'inputs',
    preview: IconButtonPreview,
    code: `import { IconButton } from "@ailu-ui/react";
import { Pencil } from "lucide-react";

export function Example() {
  return (
    <IconButton aria-label="Editar" onPress={() => {}}>
      <Pencil size={16} />
    </IconButton>
  );
}`,
    props: [
      { name: 'aria-label', type: `string`, default: `requerido`, description: 'Obligatorio en el tipo: sin texto visible, sin él el botón queda anónimo.' },
      { name: 'variant', type: `ButtonVariant`, default: `'ghost'`, description: 'Mismas variantes que Button.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño del cuadrado.' },
      { name: 'isPending / isDisabled', type: `boolean`, default: `false`, description: 'Estados heredados de Button.' },
    ],
    output: 'Envoltorio sobre Button con isIconOnly fijo. Olvidar el aria-label es error de compilación.',
  },
  {
    slug: 'destructive-button',
    name: 'DestructiveButton',
    category: 'inputs',
    preview: DestructiveButtonPreview,
    code: `import { DestructiveButton } from "@ailu-ui/react";

export function Example() {
  return <DestructiveButton onPress={() => {}}>Eliminar socio</DestructiveButton>;
}`,
    props: [
      { name: 'emphasis', type: `'solid' | 'soft'`, default: `'solid'`, description: '`soft` baja el énfasis cuando no es la acción principal.' },
      { name: 'size / isPending / isDisabled', type: `—`, default: `—`, description: 'Heredadas de Button.' },
    ],
    output: 'Nombrar la intención evita que una acción irreversible acabe con el color equivocado.',
  },
  {
    slug: 'status-tag',
    name: 'StatusTag',
    category: 'display',
    preview: StatusTagPreview,
    code: `import { StatusTag } from "@ailu-ui/react";

export function Example() {
  return <StatusTag status="grace" />;
}`,
    props: [
      { name: 'status', type: `'active' | 'pending' | 'grace' | 'expired' | 'suspended' | 'cancelled'`, default: `requerido`, description: 'Estado operativo; determina color y etiqueta.' },
      { name: 'label', type: `ReactNode`, default: `—`, description: 'Sustituye la etiqueta por defecto del estado.' },
      { name: 'hideDot', type: `boolean`, default: `false`, description: 'Oculta el punto de color inicial.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'sm'`, description: 'Tamaño del chip.' },
    ],
    output: 'Mapa único estado → color: sin él, el mismo estado acabaría pintado distinto en cada pantalla.',
  },
  {
    slug: 'flag-icon',
    name: 'FlagIcon',
    category: 'display',
    preview: FlagIconPreview,
    code: `import { FlagIcon } from "@ailu-ui/react";

export function Example() {
  return <FlagIcon country="MX" label="México" />;
}`,
    props: [
      { name: 'country', type: `string`, default: `requerido`, description: 'Código ISO 3166-1 alfa-2. No distingue mayúsculas.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño de la bandera.' },
      { name: 'label', type: `string`, default: `—`, description: 'Nombre accesible. Sin él la bandera se marca decorativa.' },
      { name: 'rounded', type: `boolean`, default: `false`, description: 'Recorta en círculo.' },
    ],
    output: 'Usa emoji en vez de ~250 SVGs. Si el código es inválido o la plataforma no dibuja el glifo, cae al código en texto.',
  },
  {
    slug: 'card-shell',
    name: 'CardShell',
    category: 'display',
    preview: CardShellPreview,
    code: `import { CardShell } from "@ailu-ui/react";

export function Example() {
  return (
    <CardShell title="Asistencias" description="Esta semana" isLoading={false}>
      <p>312 check-ins.</p>
    </CardShell>
  );
}`,
    props: [
      { name: 'title / description', type: `ReactNode`, default: `—`, description: 'Encabezado de la sección.' },
      { name: 'actions', type: `ReactNode`, default: `—`, description: 'Acciones alineadas a la derecha del encabezado.' },
      { name: 'footer', type: `ReactNode`, default: `—`, description: 'Pie de la tarjeta.' },
      { name: 'isLoading / loadingLines', type: `boolean / number`, default: `false / 3`, description: 'Sustituye el contenido por un esqueleto.' },
      { name: 'emptyState / isEmpty', type: `ReactNode / boolean`, default: `—`, description: 'Contenido sin datos. Si se omite isEmpty, se deduce de children.' },
    ],
    output: 'Recoge el andamiaje que se repite en cada panel de un admin para que las pantallas solo aporten contenido.',
  },
  {
    slug: 'modal-shell',
    name: 'ModalShell',
    category: 'overlay',
    preview: ModalShellPreview,
    code: `import { Button, DialogTrigger, ModalShell } from "@ailu-ui/react";

export function Example() {
  return (
    <ModalShell
      title="Reprogramar clase"
      confirmLabel="Reprogramar"
      onConfirm={async () => { await guardar(); }}
      trigger={<DialogTrigger asChild><Button>Reprogramar</Button></DialogTrigger>}
    >
      <p>Se notificará a los inscritos.</p>
    </ModalShell>
  );
}`,
    props: [
      { name: 'title / description', type: `ReactNode`, default: `—`, description: 'Encabezado del modal.' },
      { name: 'size', type: `'sm' | 'md' | 'lg' | 'xl'`, default: `'md'`, description: 'Ancho máximo.' },
      { name: 'confirmLabel / cancelLabel', type: `ReactNode`, default: `— / 'Cancelar'`, description: 'Sin confirmLabel no se renderiza el botón de confirmar.' },
      { name: 'onConfirm', type: `() => void | Promise<void>`, default: `—`, description: 'Si devuelve promesa, el pie se bloquea hasta resolverla.' },
      { name: 'footer', type: `ReactNode`, default: `—`, description: 'Sustituye los botones por defecto.' },
      { name: 'isPending / isConfirmDisabled', type: `boolean`, default: `false`, description: 'Estado del pie.' },
    ],
    output: 'Gestiona por dentro el estado de envío de un onConfirm asíncrono.',
  },
  {
    slug: 'confirm-action-dialog',
    name: 'ConfirmActionDialog',
    category: 'overlay',
    preview: ConfirmActionDialogPreview,
    code: `import { ConfirmActionDialog } from "@ailu-ui/react";

export function Example() {
  return (
    <ConfirmActionDialog
      title="¿Enviar el recordatorio?"
      description="Se enviará a 42 socios."
      onConfirm={() => enviar()}
    />
  );
}`,
    props: [
      { name: 'title / description', type: `ReactNode`, default: `—`, description: 'Pregunta y contexto.' },
      { name: 'confirmLabel', type: `ReactNode`, default: `'Confirmar'`, description: 'Texto del botón principal.' },
      { name: 'onConfirm', type: `() => void | Promise<void>`, default: `—`, description: 'Acción a ejecutar.' },
      { name: 'size', type: `ModalShellSize`, default: `'sm'`, description: 'Ancho del modal.' },
    ],
    output: 'Para acciones reversibles. Si la acción destruye datos, usa DestructiveActionDialog.',
  },
  {
    slug: 'destructive-action-dialog',
    name: 'DestructiveActionDialog',
    category: 'overlay',
    preview: DestructiveActionDialogPreview,
    code: `import { DestructiveActionDialog } from "@ailu-ui/react";

export function Example() {
  return (
    <DestructiveActionDialog
      title="Eliminar socio"
      description="Esta acción no se puede deshacer."
      consequences={["Se borrará su historial.", "Se cancelarán sus reservas."]}
      confirmationText="ELIMINAR"
      onConfirm={() => borrar()}
    />
  );
}`,
    props: [
      { name: 'consequences', type: `readonly ReactNode[]`, default: `—`, description: 'Consecuencias concretas, en lista.' },
      { name: 'confirmationText', type: `string`, default: `—`, description: 'Exige teclear ese texto exacto para habilitar la confirmación.' },
      { name: 'confirmationLabel', type: `ReactNode`, default: `—`, description: 'Etiqueta del campo de confirmación.' },
      { name: 'confirmLabel', type: `ReactNode`, default: `'Eliminar'`, description: 'Texto del botón rojo.' },
      { name: 'onConfirm', type: `() => void | Promise<void>`, default: `—`, description: 'Acción destructiva.' },
    ],
    output: 'El foco inicial va a Cancelar: ante la duda, Enter no debe disparar la acción irreversible.',
  },
  {
    slug: 'query-error-state',
    name: 'QueryErrorState',
    category: 'feedback',
    preview: QueryErrorStatePreview,
    code: `import { QueryErrorState } from "@ailu-ui/react";

export function Example() {
  return <QueryErrorState error={error} onRetry={() => refetch()} />;
}`,
    props: [
      { name: 'error', type: `unknown`, default: `—`, description: 'Error capturado. Se usa para deducir `kind`.' },
      { name: 'kind', type: `'network' | 'notFound' | 'forbidden' | 'server' | 'unknown'`, default: `inferido`, description: 'Clase de fallo.' },
      { name: 'onRetry / isRetrying', type: `() => void / boolean`, default: `—`, description: 'Reintento. No se muestra en 404 ni 403.' },
      { name: 'size', type: `'inline' | 'page'`, default: `'inline'`, description: 'Compacto o a página completa.' },
      { name: 'showDetails', type: `boolean`, default: `false`, description: 'Muestra el detalle técnico plegable.' },
    ],
    output: 'inferErrorKind reconoce status/statusCode y el TypeError de fetch. Sin reintento en 404/403: repetir daría el mismo error.',
  },
  {
    slug: 'submit-status-overlay',
    name: 'SubmitStatusOverlay',
    category: 'feedback',
    preview: SubmitStatusOverlayPreview,
    code: `import { SubmitStatusOverlay } from "@ailu-ui/react";

export function Example() {
  return (
    <div className="relative">
      <SubmitStatusOverlay status={status} onDone={() => setStatus("idle")} />
      {/* formulario */}
    </div>
  );
}`,
    props: [
      { name: 'status', type: `'idle' | 'submitting' | 'success' | 'error'`, default: `requerido`, description: 'Estado del envío. `idle` no renderiza nada.' },
      { name: 'autoHideDelay', type: `number`, default: `1600`, description: 'Milisegundos antes de llamar a onDone. `0` lo deja fijo.' },
      { name: 'onDone', type: `() => void`, default: `—`, description: 'Se dispara al terminar de mostrar el estado final.' },
      { name: 'isFullScreen', type: `boolean`, default: `false`, description: 'Cubre la pantalla en vez del contenedor relativo.' },
    ],
    output: 'Bloquea la interacción durante el envío, evitando el doble submit. Usa role="alert" en el fallo y role="status" en el resto.',
  },
  {
    slug: 'gym-grace-banner',
    name: 'GymGraceBanner',
    category: 'feedback',
    preview: GymGraceBannerPreview,
    code: `import { GymGraceBanner } from "@ailu-ui/react";

export function Example() {
  return (
    <GymGraceBanner
      daysRemaining={3}
      planName="Premium"
      endsOn="2026-08-04"
      onAction={() => irAPagar()}
    />
  );
}`,
    props: [
      { name: 'daysRemaining', type: `number`, default: `requerido`, description: 'Días de gracia restantes. 0 o menos = periodo agotado.' },
      { name: 'endsOn', type: `Date | string`, default: `—`, description: 'Fecha de fin, mostrada junto a los días.' },
      { name: 'planName', type: `ReactNode`, default: `—`, description: 'Plan afectado.' },
      { name: 'onAction / actionLabel', type: `() => void / ReactNode`, default: `— / 'Renovar ahora'`, description: 'Acción principal.' },
      { name: 'onDismiss', type: `() => void`, default: `—`, description: 'Permite descartar, salvo con el plazo agotado.' },
      { name: 'urgentThreshold', type: `number`, default: `3`, description: 'Días por debajo de los cuales el aviso pasa a rojo.' },
    ],
    output: 'El tono sube de aviso a error al agotarse el plazo. Agotado no se puede descartar: es un bloqueo, no una notificación.',
  },
  {
    slug: 'row-actions-menu',
    name: 'RowActionsMenu',
    category: 'data',
    preview: RowActionsMenuPreview,
    code: `import { RowActionsMenu } from "@ailu-ui/react";

export function Example() {
  return (
    <RowActionsMenu
      label="Ana Ruiz"
      actions={[
        { id: "edit", label: "Editar" },
        { id: "delete", label: "Eliminar", destructive: true },
      ]}
    />
  );
}`,
    props: [
      { name: 'actions', type: `readonly RowAction[]`, default: `requerido`, description: 'Acciones del menú.' },
      { name: 'label', type: `ReactNode`, default: `—`, description: 'Título del menú, útil para identificar la fila.' },
      { name: 'triggerLabel', type: `string`, default: `'Acciones de la fila'`, description: 'Nombre accesible del disparador.' },
      { name: 'align', type: `'start' | 'end'`, default: `'end'`, description: 'Alineación del menú.' },
    ],
    output: 'Las acciones destructivas se reordenan al final y se separan: pegar "Eliminar" a "Editar" invita al clic equivocado.',
  },
  {
    slug: 'entity-autocomplete',
    name: 'EntityAutoComplete',
    category: 'inputs',
    preview: EntityAutoCompletePreview,
    code: `import { EntityAutoComplete } from "@ailu-ui/react";

export function Example() {
  return (
    <EntityAutoComplete
      label="Buscar socio"
      options={socios}
      onSelect={(s) => setSocio(s)}
      onSearch={(q) => buscar(q)}
    />
  );
}`,
    props: [
      { name: 'options', type: `readonly EntityOption<T>[]`, default: `requerido`, description: 'Opciones. Con onSearch, el resultado de la última búsqueda.' },
      { name: 'value / defaultValue', type: `EntityOption<T> | null`, default: `—`, description: 'Selección controlada o inicial.' },
      { name: 'onSelect', type: `(option) => void`, default: `—`, description: 'Devuelve la entidad entera, no solo su id.' },
      { name: 'onSearch / debounce', type: `(query) => void / number`, default: `— / 250`, description: 'Búsqueda remota. Sin ella, el filtrado es en memoria.' },
      { name: 'minChars', type: `number`, default: `0`, description: 'Caracteres mínimos antes de buscar.' },
      { name: 'isLoading / isDisabled / isInvalid', type: `boolean`, default: `false`, description: 'Estados del campo.' },
    ],
    output: 'Con onSearch no vuelve a filtrar en cliente: eso escondería resultados que el backend sí considera válidos.',
  },
  {
    slug: 'platform-shell-context',
    name: 'PlatformShellContext',
    category: 'display',
    preview: PlatformShellContextPreview,
    code: `import { PlatformShellProvider, usePlatformShell } from "@ailu-ui/react";

export function App() {
  return (
    <PlatformShellProvider user={user} views={views}>
      <Panel />
    </PlatformShellProvider>
  );
}

// const { isSidebarOpen, toggleSidebar, user, activeViewId } = usePlatformShell();`,
    props: [
      { name: 'user / tenant', type: `ShellUser / ShellTenant`, default: `—`, description: 'Identidad activa.' },
      { name: 'views / activeViewId', type: `readonly ShellView[] / string`, default: `[]`, description: 'Vistas del panel y la activa.' },
      { name: 'onViewChange', type: `(id: string) => void`, default: `—`, description: 'Cambio de vista.' },
      { name: 'defaultSidebarOpen / defaultSidebarCollapsed', type: `boolean`, default: `true / false`, description: 'Estado inicial de la barra.' },
      { name: 'mobileBreakpoint', type: `number`, default: `768`, description: 'Ancho por debajo del cual la barra pasa a overlay.' },
    ],
    output: 'usePlatformShell devuelve valores por defecto sin provider, para poder renderizar piezas del shell aisladas en tests o previews.',
  },
  {
    slug: 'ecme-shell',
    name: 'EcmeShell',
    category: 'display',
    preview: EcmeShellPreview,
    code: `import { EcmeShell } from "@ailu-ui/react";

export function App() {
  return (
    <EcmeShell
      views={views}
      user={user}
      brand={<Logo />}
      sidebar={<Nav />}
      sidebarFooter={<SideNavUserFooter />}
      header={<AdminViewSwitcher />}
      headerExtras={<AdminShellHeaderExtras />}
    >
      <Contenido />
    </EcmeShell>
  );
}`,
    props: [
      { name: 'brand / sidebar / sidebarFooter', type: `ReactNode`, default: `—`, description: 'Contenido de la barra lateral.' },
      { name: 'header / headerExtras', type: `ReactNode`, default: `—`, description: 'Zonas izquierda y derecha del encabezado.' },
      { name: 'banner', type: `ReactNode`, default: `—`, description: 'Banda a todo el ancho bajo el encabezado.' },
      { name: 'sidebarWidth / collapsedWidth', type: `number`, default: `272 / 72`, description: 'Anchos de la barra.' },
      { name: 'user / views / …', type: `—`, default: `—`, description: 'Se reenvían al PlatformShellProvider interno.' },
    ],
    output: 'Monta el provider por dentro: basta renderizarlo en la raíz. En móvil la barra pasa a overlay con velo.',
  },
  {
    slug: 'admin-shell-header-extras',
    name: 'AdminShellHeaderExtras',
    category: 'display',
    preview: AdminShellHeaderExtrasPreview,
    code: `import { AdminShellHeaderExtras } from "@ailu-ui/react";

export function Example() {
  return (
    <AdminShellHeaderExtras
      actions={[{ id: "notif", icon: <Bell size={16} />, label: "Notificaciones", count: 12 }]}
      trailing={<Avatar size="sm" fallback="AR" />}
    />
  );
}`,
    props: [
      { name: 'actions', type: `readonly HeaderExtraAction[]`, default: `[]`, description: 'Acciones rápidas del encabezado.' },
      { name: 'trailing', type: `ReactNode`, default: `—`, description: 'Bloque final, normalmente el menú de usuario.' },
      { name: 'children', type: `ReactNode`, default: `—`, description: 'Contenido libre antes de las acciones.' },
      { name: 'maxCount', type: `number`, default: `99`, description: 'Tope del contador antes de mostrar "+".' },
    ],
    output: 'El contador entra en el aria-label: un lector de pantalla no ve el badge y "Notificaciones" a secas perdería el dato.',
  },
  {
    slug: 'admin-view-switcher',
    name: 'AdminViewSwitcher',
    category: 'navigation',
    preview: AdminViewSwitcherPreview,
    code: `import { AdminViewSwitcher } from "@ailu-ui/react";

export function Example() {
  return <AdminViewSwitcher views={views} value={view} onValueChange={setView} />;
}`,
    props: [
      { name: 'views', type: `readonly ShellView[]`, default: `del shell`, description: 'Vistas disponibles.' },
      { name: 'value / onValueChange', type: `string / (id) => void`, default: `del shell`, description: 'Vista activa.' },
      { name: 'variant', type: `'auto' | 'segmented' | 'menu'`, default: `'auto'`, description: '`auto` cambia a menú cuando hay muchas vistas.' },
      { name: 'menuThreshold', type: `number`, default: `4`, description: 'Vistas a partir de las cuales auto usa menú.' },
      { name: 'size', type: `'sm' | 'md'`, default: `'sm'`, description: 'Tamaño del control.' },
    ],
    output: 'Sin props toma las vistas del PlatformShellProvider. Un segmentado con ocho opciones no cabe en el encabezado.',
  },
  {
    slug: 'side-nav-user-footer',
    name: 'SideNavUserFooter',
    category: 'display',
    preview: SideNavUserFooterPreview,
    code: `import { SideNavUserFooter } from "@ailu-ui/react";

export function Example() {
  return (
    <SideNavUserFooter
      actions={[{ id: "logout", label: "Cerrar sesión", destructive: true }]}
    />
  );
}`,
    props: [
      { name: 'user', type: `ShellUser`, default: `del shell`, description: 'Usuario mostrado.' },
      { name: 'actions', type: `readonly UserMenuAction[]`, default: `[]`, description: 'Acciones del menú de cuenta.' },
      { name: 'isCollapsed', type: `boolean`, default: `del shell`, description: 'Fuerza el modo colapsado.' },
    ],
    output: 'Colapsado deja solo el avatar pero conserva el menú: perder "Cerrar sesión" al plegar la barra sería una regresión.',
  },
  {
    slug: 'fs-calendar',
    name: 'FsCalendar',
    category: 'data',
    preview: FsCalendarPreview,
    code: `import { FsCalendar } from "@ailu-ui/react";

export function Example() {
  return (
    <FsCalendar
      events={clases}
      onEventClick={(e) => abrir(e)}
      onDayClick={(d) => nuevaClase(d)}
    />
  );
}`,
    props: [
      { name: 'events', type: `readonly FsEvent<T>[]`, default: `requerido`, description: 'Eventos con fecha ISO y hora opcional.' },
      { name: 'value / defaultValue', type: `string`, default: `hoy`, description: 'Mes o semana visible.' },
      { name: 'view / defaultView', type: `'month' | 'week'`, default: `'month'`, description: 'Vista de la agenda.' },
      { name: 'onEventClick / onDayClick', type: `(event) / (date) => void`, default: `—`, description: 'Interacción con la rejilla.' },
      { name: 'maxPerDay', type: `number`, default: `3`, description: 'Eventos por celda antes de resumir con "+N".' },
      { name: 'firstDayOfWeek', type: `'sun' | 'mon'`, default: `'mon'`, description: 'Primer día de la semana.' },
      { name: 'isLoading', type: `boolean`, default: `false`, description: 'Marca la agenda como ocupada.' },
    ],
    output: 'Frente a Calendar —que selecciona una fecha— aquí no se selecciona nada: muestra qué ocurre cada día. Indexa los eventos por día para no recorrer el array en cada celda.',
  },
  {
    slug: 'fs-chart',
    name: 'FsChart',
    category: 'data',
    preview: FsChartPreview,
    code: `import { FsChart } from "@ailu-ui/react";

export function Example() {
  return (
    <FsChart
      type="area"
      title="Altas y bajas"
      categories={["Ene", "Feb", "Mar"]}
      series={[{ id: "altas", label: "Altas", data: [24, 31, 28] }]}
    />
  );
}`,
    props: [
      { name: 'series', type: `readonly FsSeries[]`, default: `requerido`, description: 'Series de datos. `null` en un punto corta la línea.' },
      { name: 'categories', type: `readonly string[]`, default: `requerido`, description: 'Etiquetas del eje X, una por punto.' },
      { name: 'type', type: `'line' | 'area' | 'bar'`, default: `'line'`, description: 'Tipo de gráfico.' },
      { name: 'height', type: `number`, default: `240`, description: 'Alto del área de dibujo.' },
      { name: 'minValue / maxValue', type: `number`, default: `0 / auto`, description: 'Fuerza los extremos del eje Y.' },
      { name: 'showGrid / showLegend', type: `boolean`, default: `true`, description: 'Rejilla y leyenda.' },
      { name: 'formatValue', type: `(value: number) => string`, default: `Intl.NumberFormat`, description: 'Formato de ejes y tooltip.' },
      { name: 'isLoading / emptyMessage', type: `boolean / ReactNode`, default: `false`, description: 'Estados de carga y sin datos.' },
    ],
    output: 'SVG sin dependencias de gráficos. La paleta usa tokens del tema, así que sigue la marca y el modo oscuro. Un hueco corta el trazo en vez de unir extremos, que inventaría una tendencia.',
  },
  {
    slug: 'abbreviate-number',
    name: 'AbbreviateNumber',
    category: 'display',
    preview: AbbreviateNumberPreview,
    code: `import { AbbreviateNumber } from "@ailu-ui/react";

export function Example() {
  return <AbbreviateNumber value={1250000} prefix="$" />;
}`,
    props: [
      { name: 'value', type: `number`, default: `requerido`, description: 'Número a abreviar.' },
      { name: 'precision', type: `number`, default: `1`, description: 'Decimales del valor abreviado.' },
      { name: 'threshold', type: `number`, default: `1000`, description: 'Por debajo de este valor no se abrevia.' },
      { name: 'prefix / suffix', type: `string`, default: `—`, description: 'Texto pegado al número.' },
      { name: 'locale', type: `string`, default: `del sistema`, description: 'Separador decimal.' },
    ],
    output: 'Trunca en vez de redondear: mostrar "1M" para 999 999 exageraría la cifra. El valor exacto queda en el title.',
  },
  {
    slug: 'grow-shrink-value',
    name: 'GrowShrinkValue',
    category: 'display',
    preview: GrowShrinkValuePreview,
    code: `import { GrowShrinkValue } from "@ailu-ui/react";

export function Example() {
  return <GrowShrinkValue value={12.4} suffix="%" />;
}`,
    props: [
      { name: 'value', type: `number`, default: `requerido`, description: 'Variación. Positiva crece, negativa decrece.' },
      { name: 'inverted', type: `boolean`, default: `false`, description: 'Invierte los colores: para bajas o gasto, subir es malo.' },
      { name: 'showIcon', type: `boolean`, default: `true`, description: 'Flecha de dirección.' },
      { name: 'hideSign', type: `boolean`, default: `false`, description: 'Oculta el signo delante del número.' },
      { name: 'precision', type: `number`, default: `1`, description: 'Decimales mostrados.' },
    ],
    output: 'El signo lo aporta el componente vía signDisplay, salvo que se oculte.',
  },
  {
    slug: 'icon-text',
    name: 'IconText',
    category: 'display',
    preview: IconTextPreview,
    code: `import { IconText } from "@ailu-ui/react";
import { MapPin } from "lucide-react";

export function Example() {
  return <IconText icon={<MapPin size={16} />}>Sucursal Centro</IconText>;
}`,
    props: [
      { name: 'icon', type: `ReactNode`, default: `requerido`, description: 'Icono acompañante.' },
      { name: 'iconPosition', type: `'start' | 'end'`, default: `'start'`, description: 'Lado del icono.' },
      { name: 'iconColor', type: `string`, default: `hereda`, description: 'Color del icono.' },
      { name: 'gap', type: `'sm' | 'md'`, default: `'sm'`, description: 'Separación.' },
      { name: 'truncate', type: `boolean`, default: `false`, description: 'Corta el texto con puntos suspensivos.' },
    ],
    output: 'El icono va siempre aria-hidden: es decorativo respecto al texto y anunciarlo duplicaría la información.',
  },
  {
    slug: 'action-link',
    name: 'ActionLink',
    category: 'navigation',
    preview: ActionLinkPreview,
    code: `import { ActionLink } from "@ailu-ui/react";

export function Example() {
  return <ActionLink href="https://ejemplo.com" isExternal>Ver más</ActionLink>;
}`,
    props: [
      { name: 'isExternal', type: `boolean`, default: `false`, description: 'Abre en pestaña nueva y añade el icono externo.' },
      { name: 'endIcon', type: `ReactNode`, default: `—`, description: 'Icono final propio.' },
      { name: 'underline', type: `'hover' | 'always' | 'none'`, default: `'hover'`, description: 'Comportamiento del subrayado.' },
      { name: 'isMuted', type: `boolean`, default: `false`, description: 'Hereda el color del texto en vez del acento.' },
    ],
    output: 'Con isExternal añade rel="noopener noreferrer": sin noopener la página destino puede manipular la de origen.',
  },
  {
    slug: 'double-sided-image',
    name: 'DoubleSidedImage',
    category: 'display',
    preview: DoubleSidedImagePreview,
    code: `import { DoubleSidedImage } from "@ailu-ui/react";

export function Example() {
  return <DoubleSidedImage src="/hero.png" darkSrc="/hero-dark.png" alt="Panel" />;
}`,
    props: [
      { name: 'src', type: `string`, default: `requerido`, description: 'Imagen del tema claro.' },
      { name: 'darkSrc', type: `string`, default: `requerido`, description: 'Imagen del tema oscuro.' },
      { name: 'alt', type: `string`, default: `requerido`, description: 'Texto alternativo.' },
    ],
    output: 'Renderiza las dos y alterna con CSS: sin parpadeo en la hidratación y sin leer el tema en el cliente.',
  },
  {
    slug: 'container',
    name: 'Container',
    category: 'display',
    preview: ContainerPreview,
    code: `import { Container } from "@ailu-ui/react";

export function Example() {
  return <Container width="lg" as="main">Contenido</Container>;
}`,
    props: [
      { name: 'width', type: `'sm' | 'md' | 'lg' | 'xl' | 'full'`, default: `'lg'`, description: 'Ancho máximo del contenido.' },
      { name: 'gutter', type: `boolean`, default: `true`, description: 'Padding horizontal responsivo.' },
      { name: 'as', type: `'div' | 'main' | 'section' | 'article'`, default: `'div'`, description: 'Elemento renderizado.' },
    ],
  },
  {
    slug: 'affix',
    name: 'Affix',
    category: 'display',
    preview: AffixPreview,
    code: `import { Affix } from "@ailu-ui/react";

export function Example() {
  return (
    <Affix offsetTop={16} affixedClassName="shadow-md">
      <Toolbar />
    </Affix>
  );
}`,
    props: [
      { name: 'offsetTop', type: `number`, default: `0`, description: 'Distancia al borde superior al fijarse.' },
      { name: 'offsetBottom', type: `number`, default: `—`, description: 'Fija al borde inferior en vez del superior.' },
      { name: 'onAffixChange', type: `(affixed: boolean) => void`, default: `—`, description: 'Cambio entre fijado y en flujo.' },
      { name: 'affixedClassName', type: `string`, default: `—`, description: 'Clases solo mientras está fijado.' },
    ],
    output: 'Usa IntersectionObserver sobre un centinela en vez de escuchar scroll: el navegador avisa solo cuando el estado cambia.',
  },
  {
    slug: 'sticky-footer',
    name: 'StickyFooter',
    category: 'display',
    preview: StickyFooterPreview,
    code: `import { StickyFooter } from "@ailu-ui/react";

export function Example() {
  return (
    <StickyFooter spread>
      <span>Cambios sin guardar</span>
      <Button>Guardar</Button>
    </StickyFooter>
  );
}`,
    props: [
      { name: 'spread', type: `boolean`, default: `false`, description: 'Reparte el contenido a los extremos.' },
      { name: 'elevated', type: `boolean`, default: `true`, description: 'Sombra superior.' },
      { name: 'isFixed', type: `boolean`, default: `false`, description: 'Fija a la ventana en vez del contenedor con scroll.' },
    ],
    output: 'Reserva env(safe-area-inset-bottom): en móviles con barra de gestos, sin ella los botones quedan bajo la franja del sistema.',
  },
  {
    slug: 'masonry',
    name: 'Masonry',
    category: 'display',
    preview: MasonryPreview,
    code: `import { Masonry } from "@ailu-ui/react";

export function Example() {
  return <Masonry columns={3}>{items}</Masonry>;
}`,
    props: [
      { name: 'columns', type: `2 | 3 | 4 | 5`, default: `3`, description: 'Columnas en el punto de ruptura más ancho.' },
      { name: 'gap', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Separación entre elementos.' },
    ],
    output: 'Usa columns de CSS: no mide nada y reacciona solo al redimensionar. A cambio el orden de lectura es por columna, no por fila.',
  },
  {
    slug: 'adaptive-card',
    name: 'AdaptiveCard',
    category: 'display',
    preview: AdaptiveCardPreview,
    code: `import { AdaptiveCard } from "@ailu-ui/react";

export function Example() {
  return <AdaptiveCard density="comfortable">Contenido</AdaptiveCard>;
}`,
    props: [
      { name: 'bodyOnly', type: `boolean`, default: `false`, description: 'Quita borde, fondo y sombra: queda solo el contenido.' },
      { name: 'density', type: `'compact' | 'normal' | 'comfortable'`, default: `'normal'`, description: 'Padding interno.' },
      { name: 'noPadding', type: `boolean`, default: `false`, description: 'Elimina el padding.' },
    ],
    output: 'bodyOnly permite reutilizar la misma pantalla dentro y fuera de una tarjeta sin duplicar marcado ni anidar tarjetas.',
  },
  {
    slug: 'custom-format-input',
    name: 'CustomFormatInput',
    category: 'inputs',
    preview: CustomFormatInputPreview,
    code: `import { CustomFormatInput } from "@ailu-ui/react";

export function Example() {
  return (
    <CustomFormatInput
      format={(v) => v.replace(/(.{3})/g, "$1-")}
      parse={(v) => v.replace(/\D/g, "")}
    />
  );
}`,
    props: [
      { name: 'format', type: `(raw: string) => string`, default: `requerido`, description: 'Convierte el valor crudo en el visible.' },
      { name: 'parse', type: `(input: string) => string`, default: `identidad`, description: 'Extrae el valor crudo de lo tecleado.' },
      { name: 'value / defaultValue', type: `string`, default: `—`, description: 'Valor crudo.' },
      { name: 'onValueChange', type: `(raw, formatted) => void`, default: `—`, description: 'Recibe ambos.' },
      { name: 'name', type: `string`, default: `—`, description: 'El input oculto envía el valor crudo.' },
    ],
    output: 'Con el foco puesto muestra el crudo: reformatear mientras se escribe desplaza el cursor e impide corregir en medio.',
  },
  {
    slug: 'numeric-input',
    name: 'NumericInput',
    category: 'inputs',
    preview: NumericInputPreview,
    code: `import { NumericInput } from "@ailu-ui/react";

export function Example() {
  return <NumericInput label="Precio" prefix="$ " onValueChange={(v) => set(v)} />;
}`,
    props: [
      { name: 'value / defaultValue', type: `number | null`, default: `—`, description: 'Valor numérico.' },
      { name: 'onValueChange', type: `(value: number | null) => void`, default: `—`, description: 'Emite number, no string.' },
      { name: 'precision', type: `number`, default: `2`, description: 'Decimales permitidos.' },
      { name: 'thousandSeparator', type: `boolean`, default: `true`, description: 'Separador de miles en la vista.' },
      { name: 'prefix / suffix', type: `string`, default: `—`, description: 'Texto pegado al número.' },
      { name: 'min / max', type: `number`, default: `—`, description: 'Límites aplicados al emitir.' },
    ],
    output: 'Los límites se aplican al emitir, no al teclear: recortar mientras se escribe impediría llegar a "150" pasando por "1" con min=10.',
  },
  {
    slug: 'pattern-input',
    name: 'PatternInput',
    category: 'inputs',
    preview: PatternInputPreview,
    code: `import { PatternInput } from "@ailu-ui/react";

export function Example() {
  return <PatternInput label="Teléfono" pattern="(##) ####-####" />;
}`,
    props: [
      { name: 'pattern', type: `string`, default: `requerido`, description: '`#` es dígito y `A` letra; el resto son literales.' },
      { name: 'value / defaultValue', type: `string`, default: `—`, description: 'Valor crudo, sin literales.' },
      { name: 'onValueChange', type: `(raw, formatted) => void`, default: `—`, description: 'El crudo no incluye la máscara.' },
    ],
    output: 'Los literales de la máscara son presentación y nunca llegan al formulario.',
  },
  {
    slug: 'password-input',
    name: 'PasswordInput',
    category: 'inputs',
    preview: PasswordInputPreview,
    code: `import { PasswordInput } from "@ailu-ui/react";

export function Example() {
  return <PasswordInput label="Contraseña" showStrength />;
}`,
    props: [
      { name: 'showStrength', type: `boolean`, default: `false`, description: 'Barra con la fortaleza estimada.' },
      { name: 'hideToggle', type: `boolean`, default: `false`, description: 'Oculta el botón de mostrar/ocultar.' },
      { name: 'isInvalid / errorMessage', type: `boolean / ReactNode`, default: `—`, description: 'Estado de validación.' },
    ],
    output: 'El alternador lleva tabIndex={-1}: es una ayuda visual y no debe interponerse entre el campo y el botón de enviar al tabular.',
  },
  {
    slug: 'otp-input',
    name: 'OtpInput',
    category: 'inputs',
    preview: OtpInputPreview,
    code: `import { OtpInput } from "@ailu-ui/react";

export function Example() {
  return <OtpInput length={6} onComplete={(code) => verificar(code)} />;
}`,
    props: [
      { name: 'length', type: `number`, default: `6`, description: 'Número de casillas.' },
      { name: 'value / defaultValue', type: `string`, default: `—`, description: 'Código actual.' },
      { name: 'onValueChange / onComplete', type: `(value: string) => void`, default: `—`, description: 'onComplete solo al rellenar todas.' },
      { name: 'type', type: `'numeric' | 'alphanumeric'`, default: `'numeric'`, description: 'Caracteres admitidos.' },
      { name: 'isMasked', type: `boolean`, default: `false`, description: 'Oculta los caracteres.' },
      { name: 'withSeparator', type: `boolean`, default: `false`, description: 'Separador visual a mitad del código.' },
    ],
    output: 'Pegar el código completo rellena todas las casillas: es como llega desde el SMS o el correo. La primera casilla lleva autocomplete="one-time-code".',
  },
  {
    slug: 'debounce-input',
    name: 'DebounceInput',
    category: 'inputs',
    preview: DebounceInputPreview,
    code: `import { DebounceInput } from "@ailu-ui/react";

export function Example() {
  return <DebounceInput delay={400} onDebouncedChange={(q) => buscar(q)} />;
}`,
    props: [
      { name: 'delay', type: `number`, default: `300`, description: 'Milisegundos de espera.' },
      { name: 'onDebouncedChange', type: `(value: string) => void`, default: `—`, description: 'Se dispara tras el retardo.' },
      { name: 'onValueChange', type: `(value: string) => void`, default: `—`, description: 'Se dispara en cada pulsación.' },
      { name: 'flushOnEnter', type: `boolean`, default: `true`, description: 'Emite al pulsar Enter sin esperar.' },
      { name: 'showPendingIndicator', type: `boolean`, default: `false`, description: 'Spinner mientras hay un cambio pendiente.' },
      { name: 'startContent', type: `ReactNode`, default: `—`, description: 'Contenido al inicio del campo.' },
    ],
    output: 'Al perder el foco emite lo pendiente. Se exporta también como DebouceInput, con la errata de la plantilla Ecme, para no romper importaciones existentes.',
  },
  {
    slug: 'auto-complete',
    name: 'AutoComplete',
    category: 'inputs',
    preview: AutoCompletePreview,
    code: `import { AutoComplete } from "@ailu-ui/react";

export function Example() {
  return <AutoComplete options={["Boxeo", "MMA", "Yoga"]} label="Disciplina" />;
}`,
    props: [
      { name: 'options', type: `readonly string[]`, default: `requerido`, description: 'Sugerencias sobre las que filtrar.' },
      { name: 'value / defaultValue', type: `string`, default: `—`, description: 'Texto del campo.' },
      { name: 'onSelect', type: `(value: string) => void`, default: `—`, description: 'Solo al elegir una sugerencia.' },
      { name: 'filter', type: `(option, query) => boolean`, default: `substring`, description: 'Filtro propio.' },
      { name: 'maxItems', type: `number`, default: `8`, description: 'Máximo de sugerencias visibles.' },
    ],
    output: 'El valor no está limitado a la lista. Para elegir una entidad con id y datos asociados, usa EntityAutoComplete.',
  },
  {
    slug: 'loading',
    name: 'Loading',
    category: 'feedback',
    preview: LoadingPreview,
    code: `import { Loading } from "@ailu-ui/react";

export function Example() {
  return (
    <Loading loading={isLoading} type="cover" delay={200}>
      <Panel />
    </Loading>
  );
}`,
    props: [
      { name: 'loading', type: `boolean`, default: `requerido`, description: 'Cuando es false renderiza children sin envoltorio.' },
      { name: 'type', type: `'default' | 'cover' | 'page'`, default: `'default'`, description: 'Sustituye, cubre o llena la ventana.' },
      { name: 'delay', type: `number`, default: `0`, description: 'Milisegundos antes de mostrar el indicador.' },
      { name: 'spinner / message', type: `ReactNode`, default: `—`, description: 'Indicador y texto propios.' },
    ],
    output: 'El delay evita el parpadeo: en una respuesta de 80 ms, mostrar y ocultar el spinner se percibe como un fallo visual.',
  },
  {
    slug: 'loaders',
    name: 'loaders',
    category: 'feedback',
    preview: LoadersPreview,
    code: `import { BarLoader, CardSkeleton, DotsLoader, TableSkeleton } from "@ailu-ui/react";

export function Example() {
  return (
    <>
      <DotsLoader label="Cargando" />
      <BarLoader value={65} />
      <TableSkeleton rows={5} columns={4} />
      <CardSkeleton withMedia />
    </>
  );
}`,
    props: [
      { name: 'DotsLoader', type: `size, label`, default: `—`, description: 'Tres puntos en secuencia.' },
      { name: 'BarLoader', type: `value, isFixed`, default: `—`, description: 'Barra superior; sin value es indeterminada.' },
      { name: 'TableSkeleton', type: `rows, columns, withHeader`, default: `5, 4, true`, description: 'Esqueleto de tabla.' },
      { name: 'CardSkeleton', type: `withMedia, lines`, default: `false, 3`, description: 'Esqueleto de tarjeta.' },
    ],
    output: 'El desfase de los puntos va en animationDelay sobre la misma animación: un solo bloque de CSS sirve para los tres.',
  },
  {
    slug: 'not-found',
    name: 'NotFound',
    category: 'feedback',
    preview: NotFoundPreview,
    code: `import { NotFound } from "@ailu-ui/react";

export function Example() {
  return <NotFound homeHref="/panel" />;
}`,
    props: [
      { name: 'code', type: `ReactNode`, default: `'404'`, description: 'Código mostrado en grande.' },
      { name: 'title / description', type: `ReactNode`, default: `—`, description: 'Mensaje.' },
      { name: 'illustration', type: `ReactNode`, default: `—`, description: 'Sustituye al código.' },
      { name: 'action', type: `ReactNode`, default: `—`, description: 'Acción principal propia.' },
      { name: 'homeHref / homeLabel', type: `string / ReactNode`, default: `'/' / 'Volver al inicio'`, description: 'Enlace de vuelta.' },
      { name: 'size', type: `'inline' | 'page'`, default: `'page'`, description: 'Alto ocupado.' },
    ],
    output: 'Usa un ancla, no un botón: es navegación y debe poder abrirse en otra pestaña. Frente a QueryErrorState no ofrece reintento.',
  },
  {
    slug: 'authority-check',
    name: 'AuthorityCheck',
    category: 'display',
    preview: AuthorityCheckPreview,
    code: `import { AuthorityCheck } from "@ailu-ui/react";

export function Example() {
  return (
    <AuthorityCheck userAuthority={user.permisos} authority={["socios.borrar"]}>
      <DestructiveButton>Eliminar</DestructiveButton>
    </AuthorityCheck>
  );
}`,
    props: [
      { name: 'userAuthority', type: `readonly string[]`, default: `[]`, description: 'Permisos del usuario.' },
      { name: 'authority', type: `readonly string[]`, default: `[]`, description: 'Permisos exigidos. Vacío deja pasar.' },
      { name: 'requireAll', type: `boolean`, default: `false`, description: 'Exige todos en vez de al menos uno.' },
      { name: 'fallback', type: `ReactNode`, default: `null`, description: 'Contenido sin permiso.' },
    ],
    output: 'Es un filtro de interfaz, no de seguridad: quien controle el cliente puede saltárselo. La autorización real va en el servidor.',
  },
  {
    slug: 'ellipsis-button',
    name: 'EllipsisButton',
    category: 'inputs',
    preview: EllipsisButtonPreview,
    code: `import { EllipsisButton } from "@ailu-ui/react";

export function Example() {
  return <EllipsisButton onPress={() => abrirMenu()} />;
}`,
    props: [
      { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Orientación de los puntos.' },
      { name: 'aria-label', type: `string`, default: `'Más opciones'`, description: 'Nombre accesible.' },
      { name: 'variant / size', type: `—`, default: `—`, description: 'Heredadas de IconButton.' },
    ],
  },
  {
    slug: 'nav-toggle',
    name: 'NavToggle',
    category: 'navigation',
    preview: NavTogglePreview,
    code: `import { NavToggle } from "@ailu-ui/react";

export function Example() {
  return <NavToggle />;
}`,
    props: [
      { name: 'isOpen', type: `boolean`, default: `del shell`, description: 'Estado controlado.' },
      { name: 'onToggle', type: `() => void`, default: `del shell`, description: 'Handler de alternancia.' },
      { name: 'animated', type: `boolean`, default: `true`, description: 'Anima entre hamburguesa y aspa.' },
      { name: 'controls', type: `string`, default: `—`, description: 'Id del elemento controlado, para aria-controls.' },
    ],
    output: 'Sin props toma el estado del PlatformShellProvider, así que la misma instancia sirve en el encabezado y dentro del panel.',
  },
  {
    slug: 'toggle-drawer',
    name: 'ToggleDrawer',
    category: 'overlay',
    preview: ToggleDrawerPreview,
    code: `import { Button, ToggleDrawer } from "@ailu-ui/react";

export function Example() {
  return (
    <ToggleDrawer trigger={<Button>Filtros</Button>} title="Filtros">
      <Filtros />
    </ToggleDrawer>
  );
}`,
    props: [
      { name: 'trigger', type: `ReactElement`, default: `requerido`, description: 'Elemento que abre el panel; recibe onClick y aria-expanded.' },
      { name: 'title / description / footer', type: `ReactNode`, default: `—`, description: 'Secciones del panel.' },
      { name: 'placement', type: `'top' | 'bottom' | 'left' | 'right'`, default: `'right'`, description: 'Borde de entrada.' },
      { name: 'backdrop', type: `—`, default: `'opaque'`, description: 'Estilo del velo.' },
      { name: 'isDismissable', type: `boolean`, default: `true`, description: 'Cerrar pulsando el velo.' },
    ],
    output: 'El trigger se clona en vez de envolverse: un nodo extra rompería layouts donde el botón es hijo directo de un flex o grid.',
  },
  {
    slug: 'users-avatar-group',
    name: 'UsersAvatarGroup',
    category: 'display',
    preview: UsersAvatarGroupPreview,
    code: `import { UsersAvatarGroup } from "@ailu-ui/react";

export function Example() {
  return <UsersAvatarGroup users={socios} max={4} />;
}`,
    props: [
      { name: 'users', type: `readonly AvatarUser[]`, default: `requerido`, description: 'Usuarios con id, nombre y avatar opcional.' },
      { name: 'max', type: `number`, default: `4`, description: 'Máximo visible; el resto se resume.' },
      { name: 'size', type: `AvatarSize`, default: `'sm'`, description: 'Tamaño de los avatares.' },
      { name: 'showTooltip', type: `boolean`, default: `true`, description: 'Nombre al pasar el cursor.' },
      { name: 'onSelect', type: `(user) => void`, default: `—`, description: 'Hace pulsables los avatares.' },
    ],
    output: 'Frente a Avatar.Group —que agrupa nodos sueltos— parte de datos y resuelve iniciales, tooltip y contador.',
  },
  {
    slug: 'confirm-dialog',
    name: 'ConfirmDialog',
    category: 'overlay',
    preview: ConfirmDialogPreview,
    code: `import { ConfirmDialog } from "@ailu-ui/react";

export function Example() {
  return (
    <ConfirmDialog
      isOpen={open}
      onClose={() => setOpen(false)}
      type="danger"
      title="¿Eliminar la clase?"
      onConfirm={() => borrar()}
    />
  );
}`,
    props: [
      { name: 'isOpen / onClose', type: `boolean / () => void`, default: `requerido`, description: 'Estado controlado desde fuera.' },
      { name: 'type', type: `'info' | 'success' | 'warning' | 'danger'`, default: `'warning'`, description: 'Icono y color del botón.' },
      { name: 'title / children', type: `ReactNode`, default: `—`, description: 'Mensaje.' },
      { name: 'confirmText / cancelText', type: `ReactNode`, default: `'Confirmar' / 'Cancelar'`, description: 'Etiquetas.' },
      { name: 'hideCancel', type: `boolean`, default: `false`, description: 'Convierte el diálogo en un aviso.' },
    ],
    output: 'Es la diferencia con ConfirmActionDialog, que lleva su propio trigger: éste encaja cuando la confirmación se dispara desde lógica.',
  },
  {
    slug: 'preset-segment-item-option',
    name: 'PresetSegmentItemOption',
    category: 'inputs',
    preview: PresetSegmentItemOptionPreview,
    code: `import { PresetSegmentItemOption } from "@ailu-ui/react";

export function Example() {
  return (
    <PresetSegmentItemOption
      title="Premium"
      description="Clases ilimitadas."
      endContent="$1,200"
      isSelected={plan === "premium"}
      onSelect={() => setPlan("premium")}
    />
  );
}`,
    props: [
      { name: 'isSelected / defaultSelected', type: `boolean`, default: `false`, description: 'Estado de selección.' },
      { name: 'onSelect', type: `(selected: boolean) => void`, default: `—`, description: 'Cambio de selección.' },
      { name: 'title / description', type: `ReactNode`, default: `—`, description: 'Contenido de la opción.' },
      { name: 'icon / endContent', type: `ReactNode`, default: `—`, description: 'Icono y contenido a la derecha.' },
      { name: 'role', type: `'radio' | 'checkbox'`, default: `'radio'`, description: 'Excluyente o múltiple.' },
      { name: 'hideCheck', type: `boolean`, default: `false`, description: 'Oculta la marca de la esquina.' },
    ],
    output: 'Alternativa a Radio cuando cada opción necesita título, descripción y precio. La marca va superpuesta para no alterar el alto al seleccionar.',
  },
  {
    slug: 'calendar-view',
    name: 'CalendarView',
    category: 'data',
    preview: CalendarViewPreview,
    code: `import { CalendarView } from "@ailu-ui/react";

export function Example() {
  return <CalendarView events={clases} defaultValue="2026-08-03" />;
}`,
    props: [
      { name: 'events', type: `readonly CalendarViewEvent[]`, default: `[]`, description: 'Eventos con fecha ISO y hora opcional.' },
      { name: 'value / defaultValue', type: `string | null`, default: `hoy`, description: 'Día seleccionado.' },
      { name: 'onSelect', type: `(date: string) => void`, default: `—`, description: 'Cambio de día.' },
      { name: 'showDayEvents', type: `boolean`, default: `true`, description: 'Lista los eventos del día bajo la rejilla.' },
      { name: 'firstDayOfWeek', type: `'sun' | 'mon'`, default: `'mon'`, description: 'Primer día de la semana.' },
    ],
    output: 'Se diferencia de FsCalendar en la densidad: aquél necesita el ancho de una página; éste cabe en la columna de un dashboard resumiendo cada día en puntos.',
  },
  {
    slug: 'chart',
    name: 'Chart',
    category: 'data',
    preview: ChartPreview,
    code: `import { Chart } from "@ailu-ui/react";

export function Example() {
  return (
    <Chart
      type="donut"
      title="Socios por plan"
      data={[{ id: "premium", label: "Premium", value: 128 }]}
    />
  );
}`,
    props: [
      { name: 'type', type: `'donut' | 'pie' | 'radial' | 'sparkline'`, default: `'donut'`, description: 'Forma del gráfico.' },
      { name: 'data', type: `readonly ChartSlice[]`, default: `requerido`, description: 'Porciones con id, label y value.' },
      { name: 'centerLabel / centerSublabel', type: `ReactNode`, default: `total`, description: 'Texto central del donut.' },
      { name: 'size / thickness', type: `number`, default: `180 / 18`, description: 'Tamaño y grosor del anillo.' },
      { name: 'showLegend / showPercentage', type: `boolean`, default: `true`, description: 'Leyenda y porcentaje.' },
      { name: 'formatValue', type: `(value: number) => string`, default: `Intl.NumberFormat`, description: 'Formato de los valores.' },
    ],
    output: 'Complementa a FsChart, que cubre series temporales. Están separados porque el eje cartesiano y la geometría polar no comparten cálculo.',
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
