import type { PropDoc } from '@/registry/components';

export interface ComponentDoc {
  readonly props?: readonly PropDoc[];
  readonly output?: string;
  readonly minimalExample?: string;
}

/**
 * Documentación (inputs, output y ejemplo de uso mínimo) por componente.
 * Se fusiona en la ficha del componente; los campos definidos inline en el
 * registro tienen prioridad sobre estos.
 */
export const componentDocs: Record<string, ComponentDoc> = {
  button: {
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'danger' | 'danger-soft'", default: "'primary'", description: 'Estilo visual del botón. `default` y `destructive` siguen aceptándose como alias de `primary` y `danger`.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamaño del botón.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Ocupa todo el ancho del contenedor.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deshabilita el botón (equivale a `disabled`).' },
      { name: 'isPending', type: 'boolean', default: 'false', description: 'Estado de carga: muestra el spinner y bloquea la interacción.' },
      { name: 'isIconOnly', type: 'boolean', default: 'false', description: 'El botón sólo contiene un icono y se vuelve cuadrado.' },
      { name: 'disableAnimation', type: 'boolean', default: 'false', description: 'Desactiva la animación de escala al presionar.' },
      { name: 'spinner', type: 'ReactNode', default: 'Spinner interno', description: 'Indicador de carga personalizado.' },
      { name: 'onPress', type: '(e: MouseEvent) => void', default: '—', description: 'Se dispara al presionar (ratón, touch o teclado).' },
      { name: 'onClick', type: '(e: MouseEvent) => void', default: '—', description: 'Manejador de clic nativo; se sigue soportando.' },
      { name: 'children', type: 'ReactNode | (state: ButtonRenderProps) => ReactNode', default: '—', description: 'Contenido, o función que recibe el estado del botón.' },
      { name: 'render', type: '(props, state) => ReactNode', default: '—', description: 'Sustituye el elemento DOM renderizado.' },
    ],
    output:
      'Emite onPress/onClick al ser pulsado. Expone el estado como atributos de datos —data-hovered, data-pressed, data-focus-visible, data-pending— y como ButtonRenderProps (isPending, isPressed, isHovered, isFocused, isFocusVisible, isDisabled) al usar children/render como función. Al presionar aplica una escala de 0.98 (sm), 0.97 (md) o 0.96 (lg) con transición de 250 ms, respetando prefers-reduced-motion.',
    minimalExample: 'import { Button } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Button>Aceptar</Button>;\n}',
  },
  input: {
    props: [
      { name: 'label', type: 'string', default: '—', description: 'Título mostrado encima del campo.' },
      { name: 'type', type: 'string', default: "'text'", description: 'Tipo del campo HTML (text, email, password, number…).' },
      { name: 'placeholder', type: 'string', default: '—', description: 'Texto de ayuda cuando está vacío.' },
      { name: 'value', type: 'string', default: '—', description: 'Valor controlado del campo.' },
      { name: 'defaultValue', type: 'string', default: '—', description: 'Valor inicial no controlado.' },
      { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de ayuda debajo del campo.' },
      { name: 'errorMessage', type: 'ReactNode', default: '—', description: 'Mensaje de error (se muestra si isInvalid).' },
      { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Marca el campo como inválido.' },
      { name: 'isRequired', type: 'boolean', default: 'false', description: 'Requerido: añade asterisco y `required`.' },
      { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Sólo lectura.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deshabilita el campo.' },
      { name: 'isClearable', type: 'boolean', default: 'false', description: 'Muestra un botón para limpiar el valor.' },
      { name: 'onClear', type: '() => void', default: '—', description: 'Se llama al pulsar el botón de limpiar.' },
      { name: 'startContent', type: 'ReactNode', default: '—', description: 'Contenido al inicio (icono/prefijo).' },
      { name: 'endContent', type: 'ReactNode', default: '—', description: 'Contenido al final (icono/sufijo).' },
      { name: 'min / max / step', type: 'number | string', default: '—', description: 'Restricciones nativas para type="number"/"date".' },
      { name: 'minLength / maxLength', type: 'number', default: '—', description: 'Longitud mínima/máxima del texto.' },
      { name: 'pattern', type: 'string', default: '—', description: 'Expresión regular de validación nativa.' },
      { name: 'onChange', type: '(e: ChangeEvent) => void', default: '—', description: 'Se dispara al cambiar el valor.' },
      { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'Callback simplificado con sólo el valor.' },
      { name: 'emailSuggestions', type: 'boolean', default: "type === 'email'", description: 'Sugiere dominios al escribir "@".' },
      { name: 'emailDomains', type: 'string[]', default: 'gmail, hotmail, outlook…', description: 'Lista de dominios sugeridos.' },
    ],
    output: 'Emite onChange (evento) y onValueChange (valor) al escribir. Con isClearable, el botón limpia y dispara onClear. Hereda todas las props nativas de <input> (min, max, step, minLength, maxLength, pattern, required, readOnly, name, autoComplete…).',
    minimalExample: 'import { Input } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Input label="Correo" type="email" placeholder="tucorreo@…" />;\n}',
  },
  checkbox: {
    props: [
      { name: 'isSelected', type: 'boolean', default: 'false', description: 'Estado marcado (controlado).' },
      { name: 'defaultSelected', type: 'boolean', default: 'false', description: 'Estado marcado inicial (no controlado).' },
      { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Estado indeterminado: muestra un guion en lugar de la palomita.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deshabilita la casilla y su texto de ayuda.' },
      { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Estado de error: control y mensaje en rojo.' },
      { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Sólo lectura: no cambia al interactuar.' },
      { name: 'isRequired', type: 'boolean', default: 'false', description: 'Obligatoria para enviar el formulario.' },
      { name: 'variant', type: "'primary' | 'secondary'", default: "'primary'", description: 'secondary es de menor énfasis, para usarse sobre superficies.' },
      { name: 'name / value', type: 'string', default: '—', description: 'Datos enviados en formularios HTML.' },
      { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de ayuda bajo la etiqueta.' },
      { name: 'errorMessage', type: 'ReactNode', default: '—', description: 'Mensaje mostrado cuando isInvalid.' },
      { name: 'validate', type: '(isSelected: boolean) => string | null', default: '—', description: 'Validación personalizada; devolver texto marca el campo inválido.' },
      { name: 'onChange', type: '(isSelected: boolean, e: ChangeEvent) => void', default: '—', description: 'Se dispara al alternar; primer argumento el nuevo estado.' },
      { name: 'children', type: 'ReactNode | (state: CheckboxFieldRenderProps) => ReactNode', default: '—', description: 'Etiqueta, composición o función con el estado.' },
      { name: 'render', type: '(props, state) => ReactNode', default: '—', description: 'Sustituye el elemento DOM del campo.' },
      { name: 'label / checked / defaultChecked / disabled', type: '—', default: '—', description: 'Alias retrocompatibles de children, isSelected, defaultSelected e isDisabled.' },
      { name: 'Checkbox.Content', type: 'LabelHTMLAttributes', default: '—', description: 'Etiqueta pulsable que envuelve control y texto; admite render prop.' },
      { name: 'Checkbox.Control', type: 'HTMLAttributes<HTMLSpanElement>', default: '—', description: 'Caja cuadrada del control.' },
      { name: 'Checkbox.Indicator', type: 'HTMLAttributes<HTMLSpanElement>', default: 'palomita / guion', description: 'Icono interior; acepta contenido propio.' },
    ],
    output:
      'Emite onChange(isSelected, event) al alternar. Expone su estado como atributos de datos —data-selected, data-indeterminate, data-invalid, data-disabled, data-hovered, data-pressed, data-focus-visible— y como render props (CheckboxFieldRenderProps en la raíz; CheckboxButtonRenderProps con isHovered/isPressed/isFocusVisible en Content, Control e Indicator). El relleno se anima escalando de 0.7 a 1 (100 ms) con opacidad de 200 ms, la palomita se dibuja con stroke-dashoffset en 150 ms, el borde reacciona al hover en 200 ms y el control se comprime al presionar; todo respeta prefers-reduced-motion.',
    minimalExample: 'import { Checkbox } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Checkbox>Acepto los términos</Checkbox>;\n}',
  },
  radio: {
    props: [
      { name: 'label', type: 'string', default: '—', description: 'Texto que acompaña al control.' },
      { name: 'name', type: 'string', default: '—', description: 'Nombre del grupo de radios.' },
      { name: 'value', type: 'string', default: '—', description: 'Valor asociado a esta opción.' },
      { name: 'checked', type: 'boolean', default: '—', description: 'Estado seleccionado controlado.' },
      { name: 'disabled', type: 'boolean', default: '—', description: 'Deshabilita el control.' },
      { name: 'onChange', type: '(e: ChangeEvent) => void', default: '—', description: 'Se dispara al seleccionar la opción.' },
    ],
    output: 'Emite el evento onChange con el valor seleccionado; RadioGroup solo agrupa visualmente.',
    minimalExample: 'import { Radio, RadioGroup } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <RadioGroup label="Color">\n      <Radio name="color" value="rojo" label="Rojo" />\n      <Radio name="color" value="azul" label="Azul" />\n    </RadioGroup>\n  );\n}',
  },
  switch: {
    props: [
      { name: 'checked', type: 'boolean', default: '—', description: 'Estado activado controlado.' },
      { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Estado activado inicial no controlado.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Se llama al cambiar el estado.' },
      { name: 'disabled', type: 'boolean', default: '—', description: 'Deshabilita el interruptor.' },
      { name: 'aria-label', type: 'string', default: '—', description: 'Etiqueta accesible del interruptor.' },
    ],
    output: 'Emite onCheckedChange con el nuevo estado booleano (true/false).',
    minimalExample: 'import { Switch } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Switch aria-label="Activar notificaciones" />;\n}',
  },
  'input-group': {
    props: [
      { name: 'variant', type: "'primary' | 'secondary'", default: "'primary'", description: 'primary lleva sombra; secondary es plano, para usarse sobre superficies.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Ocupa todo el ancho del contenedor.' },
      { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Marca el grupo como inválido (borde y anillo en rojo, aria-invalid en el campo).' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deshabilita el grupo; se propaga al Input/TextArea internos.' },
      { name: 'role', type: "'group' | 'region' | 'presentation'", default: "'group'", description: 'Rol de accesibilidad.' },
      { name: 'children', type: 'ReactNode | (state: GroupRenderProps) => ReactNode', default: '—', description: 'Composición: Prefix, Input/TextArea, Suffix; o función con el estado.' },
      { name: 'className', type: 'string | (state: GroupRenderProps) => string', default: '—', description: 'Clases del contenedor; admite render prop.' },
      { name: 'InputGroup.Input', type: 'InputHTMLAttributes', default: '—', description: 'Campo de una línea; hereda type, value, placeholder, readOnly…' },
      { name: 'InputGroup.TextArea', type: 'TextareaHTMLAttributes', default: 'rows=3', description: 'Campo multilínea; el grupo crece y alinea los extremos arriba.' },
      { name: 'InputGroup.Prefix', type: 'HTMLAttributes<HTMLDivElement>', default: '—', description: 'Contenido al inicio: iconos, texto, símbolos.' },
      { name: 'InputGroup.Suffix', type: 'HTMLAttributes<HTMLDivElement>', default: '—', description: 'Contenido al final: iconos, botones, badges, kbd.' },
    ],
    output: 'Contenedor de composición: no emite valores propios; los eventos salen del InputGroup.Input / InputGroup.TextArea internos. Expone su estado como atributos de datos —data-hovered, data-focus-within, data-invalid, data-disabled— y como GroupRenderProps (isHovered, isFocusWithin, isDisabled, isInvalid). Transiciones de 150 ms en fondo, borde y sombra, respetando prefers-reduced-motion. Partes: InputGroup.Root, InputGroup.Input, InputGroup.TextArea, InputGroup.Prefix, InputGroup.Suffix.',
    minimalExample: 'import { InputGroup } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <InputGroup>\n      <InputGroup.Prefix>@</InputGroup.Prefix>\n      <InputGroup.Input placeholder="usuario" />\n    </InputGroup>\n  );\n}',
  },
  select: {
    minimalExample: 'import { Select } from "@ailu-ui/react";\n\nconst options = [\n  { value: "a", label: "Opción A" },\n  { value: "b", label: "Opción B" },\n];\n\nexport function Example() {\n  return <Select options={options} aria-label="Opciones" />;\n}',
  },
  'date-picker': {
    props: [
      { name: 'value', type: 'string | null', default: '—', description: 'Fecha seleccionada (ISO "YYYY-MM-DD"), modo controlado.' },
      { name: 'defaultValue', type: 'string | null', default: '—', description: 'Fecha inicial en modo no controlado.' },
      { name: 'onValueChange', type: '(value: string | null) => void', default: '—', description: 'Se llama al seleccionar una fecha.' },
      { name: 'minValue', type: 'string', default: '—', description: 'Fecha mínima seleccionable (ISO).' },
      { name: 'maxValue', type: 'string', default: '—', description: 'Fecha máxima seleccionable (ISO).' },
      { name: 'label', type: 'string', default: '—', description: 'Etiqueta visible encima del campo.' },
      { name: 'placeholder', type: 'string', default: "'Selecciona una fecha'", description: 'Texto cuando no hay fecha.' },
      { name: 'disabled', type: 'boolean', default: '—', description: 'Deshabilita el control.' },
      { name: 'isInvalid', type: 'boolean', default: '—', description: 'Marca el campo como inválido.' },
      { name: 'name', type: 'string', default: '—', description: 'Nombre para el envío en formularios.' },
      { name: 'locale', type: 'string', default: "'es-MX'", description: 'Locale para formatear la fecha mostrada.' },
    ],
    output: 'Emite onValueChange con la fecha como string ISO "YYYY-MM-DD" (o null al limpiar).',
    minimalExample: 'import { DatePicker } from "@ailu-ui/react";\n\nexport function Example() {\n  return <DatePicker label="Fecha" />;\n}',
  },
  card: {
    props: [{ name: 'children', type: 'React.ReactNode', default: '—', description: 'Contenido compuesto de la tarjeta.' }],
    output: 'Presentacional: no emite valores; se controla vía props.',
    minimalExample: 'import { Card, CardHeader, CardTitle, CardContent } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Card>\n      <CardHeader>\n        <CardTitle>Título</CardTitle>\n      </CardHeader>\n      <CardContent>Contenido de la tarjeta.</CardContent>\n    </Card>\n  );\n}',
  },
  badge: {
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive'", default: "'default'", description: 'Estilo visual de la etiqueta.' },
      { name: 'children', type: 'React.ReactNode', default: '—', description: 'Texto o contenido de la etiqueta.' },
    ],
    output: 'Presentacional: no emite valores; se controla vía props.',
    minimalExample: 'import { Badge } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Badge>Nuevo</Badge>;\n}',
  },
  avatar: {
    props: [
      { name: 'src', type: 'string', default: '—', description: 'URL de la imagen del avatar.' },
      { name: 'alt', type: 'string', default: "''", description: 'Texto alternativo de la imagen.' },
      { name: 'fallback', type: 'string', default: '—', description: 'Texto mostrado si no hay imagen.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamaño del avatar.' },
    ],
    output: 'Presentacional: no emite valores; muestra imagen o iniciales de respaldo.',
    minimalExample: 'import { Avatar } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Avatar src="/avatar.jpg" alt="Ana" fallback="AN" />;\n}',
  },
  accordion: {
    props: [
      { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Permite abrir uno o varios paneles a la vez.' },
      { name: 'defaultValue', type: 'string[]', default: '[]', description: 'Paneles abiertos inicialmente.' },
      { name: 'value', type: 'string', default: '—', description: 'Identificador del item (en AccordionItem).' },
    ],
    output: 'Presentacional: gestiona internamente qué paneles están abiertos; no emite callback.',
    minimalExample: 'import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Accordion>\n      <AccordionItem value="a">\n        <AccordionTrigger>Pregunta</AccordionTrigger>\n        <AccordionContent>Respuesta.</AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}',
  },
  table: {
    props: [{ name: 'children', type: 'React.ReactNode', default: '—', description: 'Composición de encabezado, cuerpo, filas y celdas.' }],
    output: 'Presentacional: no emite valores; se controla vía props.',
    minimalExample: 'import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Table>\n      <TableHeader>\n        <TableRow>\n          <TableHead>Nombre</TableHead>\n        </TableRow>\n      </TableHeader>\n      <TableBody>\n        <TableRow>\n          <TableCell>Ana</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  );\n}',
  },
  'data-table': {
    props: [
      { name: 'columns', type: 'readonly DataTableColumn<T>[]', default: '—', description: 'Definición de columnas (key, header, accessor, sortable, align, render).' },
      { name: 'data', type: 'readonly T[]', default: '—', description: 'Filas de datos a mostrar.' },
      { name: 'getRowId', type: '(row: T) => string', default: '—', description: 'Devuelve el identificador único de cada fila.' },
      { name: 'caption', type: 'string', default: '—', description: 'Título accesible de la tabla.' },
      { name: 'searchable', type: 'boolean', default: 'false', description: 'Muestra un campo de búsqueda.' },
      { name: 'pageSize', type: 'number', default: '10', description: 'Filas por página.' },
      { name: 'selectable', type: 'boolean', default: 'false', description: 'Habilita casillas de selección de filas.' },
      { name: 'emptyLabel', type: 'string', default: "'Sin resultados'", description: 'Texto cuando no hay resultados.' },
    ],
    output: 'Autónoma: gestiona internamente búsqueda, orden, paginación y selección; no expone callback.',
    minimalExample: 'import { DataTable } from "@ailu-ui/react";\n\nexport function Example() {\n  const data = [{ id: "1", nombre: "Ana" }];\n  const columns = [{ key: "nombre", header: "Nombre", accessor: (r) => r.nombre }];\n  return <DataTable columns={columns} data={data} getRowId={(r) => r.id} />;\n}',
  },
  tabs: {
    props: [
      { name: 'defaultValue', type: 'string', default: '—', description: 'Pestaña activa inicial (requerida).' },
      { name: 'value', type: 'string', default: '—', description: 'Pestaña activa controlada.' },
      { name: 'onValueChange', type: '(v: string) => void', default: '—', description: 'Se llama al cambiar de pestaña.' },
    ],
    output: 'Emite onValueChange con el valor de la pestaña seleccionada.',
    minimalExample: 'import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Tabs defaultValue="uno">\n      <TabsList>\n        <TabsTrigger value="uno">Uno</TabsTrigger>\n        <TabsTrigger value="dos">Dos</TabsTrigger>\n      </TabsList>\n      <TabsContent value="uno">Contenido uno</TabsContent>\n      <TabsContent value="dos">Contenido dos</TabsContent>\n    </Tabs>\n  );\n}',
  },
  'dropdown-menu': {
    props: [
      { name: 'asChild', type: 'boolean', default: '—', description: 'Usa el hijo como disparador (en DropdownMenuTrigger).' },
      { name: 'align', type: "'start' | 'end'", default: "'start'", description: 'Alineación del contenido (en DropdownMenuContent).' },
      { name: 'destructive', type: 'boolean', default: '—', description: 'Estilo de acción destructiva (en DropdownMenuItem).' },
      { name: 'onClick', type: '(e: MouseEvent) => void', default: '—', description: 'Acción al seleccionar un item.' },
    ],
    output: 'Cada DropdownMenuItem emite su onClick al seleccionarse y cierra el menú.',
    minimalExample: 'import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <DropdownMenu>\n      <DropdownMenuTrigger>Abrir</DropdownMenuTrigger>\n      <DropdownMenuContent>\n        <DropdownMenuItem>Editar</DropdownMenuItem>\n      </DropdownMenuContent>\n    </DropdownMenu>\n  );\n}',
  },
  alert: {
    props: [
      { name: 'variant', type: "'default' | 'info' | 'success' | 'warning' | 'destructive'", default: "'default'", description: 'Estilo visual según el tipo de mensaje.' },
      { name: 'children', type: 'React.ReactNode', default: '—', description: 'Contenido, típicamente AlertTitle y AlertDescription.' },
    ],
    output: 'Presentacional: no emite valores; se controla vía props.',
    minimalExample: 'import { Alert, AlertTitle, AlertDescription } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Alert>\n      <AlertTitle>Atención</AlertTitle>\n      <AlertDescription>Revisa los datos.</AlertDescription>\n    </Alert>\n  );\n}',
  },
  toast: {
    props: [
      { name: 'title', type: 'string', default: '—', description: 'Título del aviso.' },
      { name: 'description', type: 'string', default: '—', description: 'Texto descriptivo opcional.' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'destructive'", default: "'default'", description: 'Estilo visual del aviso.' },
      { name: 'duration', type: 'number', default: '4000', description: 'Milisegundos antes de ocultarse automáticamente.' },
    ],
    output: 'El hook useToast expone la función toast() que muestra un aviso; no devuelve valores.',
    minimalExample: 'import { ToastProvider, useToast, Button } from "@ailu-ui/react";\n\nfunction Demo() {\n  const { toast } = useToast();\n  return <Button onClick={() => toast({ title: "Guardado" })}>Mostrar</Button>;\n}\n\nexport function Example() {\n  return (\n    <ToastProvider>\n      <Demo />\n    </ToastProvider>\n  );\n}',
  },
  progress: {
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Valor actual del progreso.' },
      { name: 'max', type: 'number', default: '100', description: 'Valor máximo del progreso.' },
    ],
    output: 'Presentacional: no emite valores; se controla vía props.',
    minimalExample: 'import { Progress } from "@ailu-ui/react";\n\nexport function Example() {\n  return <Progress value={60} />;\n}',
  },
  dialog: {
    props: [
      { name: 'open', type: 'boolean', default: '—', description: 'Estado abierto controlado.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Estado abierto inicial no controlado.' },
      { name: 'onOpenChange', type: '(v: boolean) => void', default: '—', description: 'Se llama al abrir o cerrar el diálogo.' },
      { name: 'asChild', type: 'boolean', default: '—', description: 'Usa el hijo como disparador (en DialogTrigger/DialogClose).' },
    ],
    output: 'Emite onOpenChange con el nuevo estado booleano (abierto/cerrado).',
    minimalExample: 'import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Dialog>\n      <DialogTrigger>Abrir</DialogTrigger>\n      <DialogContent>\n        <DialogTitle>Título</DialogTitle>\n      </DialogContent>\n    </Dialog>\n  );\n}',
  },
  tooltip: {
    props: [
      { name: 'content', type: 'React.ReactNode', default: '—', description: 'Contenido mostrado en la burbuja.' },
      { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Lado en que aparece la burbuja.' },
      { name: 'children', type: 'React.ReactElement', default: '—', description: 'Elemento que activa el tooltip al pasar el ratón o enfocar.' },
    ],
    output: 'Presentacional: no emite valores; se muestra al pasar el ratón o enfocar.',
    minimalExample: 'import { Tooltip, Button } from "@ailu-ui/react";\n\nexport function Example() {\n  return (\n    <Tooltip content="Más información">\n      <Button>Hover</Button>\n    </Tooltip>\n  );\n}',
  },
};
