import type { ExampleDoc } from '@/registry/components';
import {
  SwitchControlledExample,
  SwitchDescriptionExample,
  SwitchDisabledExample,
  SwitchReadOnlyExample,
  SwitchRenderPropsExample,
  SwitchSizesExample,
  SwitchThumbIconExample,
} from '@/components/previews/SwitchExamples';

/** Ejemplos de Switch, alineados con la documentación de HeroUI v3. */
export const switchExamples: readonly ExampleDoc[] = [
  {
    title: 'Controlado',
    description: 'isSelected + onChange(isSelected) para gobernar el estado.',
    preview: SwitchControlledExample,
    code: `import { Switch } from "@ailu-ui/react";
import { useState } from "react";

export function Controlled() {
  const [on, setOn] = useState(true);

  return (
    <Switch isSelected={on} onChange={setOn}>
      Recordatorios de clase
    </Switch>
  );
}`,
  },
  {
    title: 'Tamaños',
    description: 'sm, md y lg ajustan pista y pulgar manteniendo la proporción.',
    preview: SwitchSizesExample,
    code: `import { Switch } from "@ailu-ui/react";

export function Sizes() {
  return (
    <div className="flex flex-col gap-4">
      <Switch size="sm" defaultSelected>Small</Switch>
      <Switch size="md" defaultSelected>Medium</Switch>
      <Switch size="lg" defaultSelected>Large</Switch>
    </div>
  );
}`,
  },
  {
    title: 'Deshabilitado',
    description: 'isDisabled atenúa el control y bloquea la interacción.',
    preview: SwitchDisabledExample,
    code: `import { Switch } from "@ailu-ui/react";

export function Disabled() {
  return (
    <div className="flex flex-col gap-4">
      <Switch isDisabled>Deshabilitado</Switch>
      <Switch isDisabled defaultSelected>Deshabilitado y activo</Switch>
    </div>
  );
}`,
  },
  {
    title: 'Sólo lectura',
    description: 'isReadOnly muestra el estado sin permitir cambiarlo.',
    preview: SwitchReadOnlyExample,
    code: `import { Switch } from "@ailu-ui/react";

export function ReadOnly() {
  return (
    <Switch isReadOnly defaultSelected description="Gestionado por tu administrador.">
      Facturación automática
    </Switch>
  );
}`,
  },
  {
    title: 'Con descripción',
    description: 'description alinea el texto de ayuda bajo la etiqueta.',
    preview: SwitchDescriptionExample,
    code: `import { Switch } from "@ailu-ui/react";

export function WithDescription() {
  return (
    <Switch defaultSelected description="Te avisaremos ante cualquier cargo nuevo.">
      Alertas de pago
    </Switch>
  );
}`,
  },
  {
    title: 'Icono en el pulgar',
    description: 'thumbIcon dibuja contenido dentro del pulgar.',
    preview: SwitchThumbIconExample,
    code: `import { Switch } from "@ailu-ui/react";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export function ThumbIcon() {
  const [on, setOn] = useState(false);

  return (
    <Switch
      size="lg"
      isSelected={on}
      onChange={setOn}
      thumbIcon={on ? <Moon className="size-3" /> : <Sun className="size-3" />}
    >
      Tema oscuro
    </Switch>
  );
}`,
  },
  {
    title: 'Render props',
    description: 'children como función recibe el estado del control.',
    preview: SwitchRenderPropsExample,
    code: `import { Switch } from "@ailu-ui/react";

export function RenderProps() {
  return (
    <Switch defaultSelected>
      {({ isSelected }) => (isSelected ? "Encendido" : "Apagado")}
    </Switch>
  );
}`,
  },
];
