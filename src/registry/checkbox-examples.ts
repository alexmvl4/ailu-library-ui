import type { ExampleDoc } from '@/registry/components';
import {
  CheckboxControlledExample,
  CheckboxCustomIndicatorExample,
  CheckboxCustomRenderExample,
  CheckboxDefaultSelectedExample,
  CheckboxDescriptionExample,
  CheckboxDisabledExample,
  CheckboxExternalLabelExample,
  CheckboxFormExample,
  CheckboxFullRoundedExample,
  CheckboxIndeterminateExample,
  CheckboxInvalidExample,
  CheckboxRenderPropsExample,
  CheckboxVariantsExample,
} from '@/components/previews/CheckboxExamples';

/** Ejemplos del Checkbox, alineados con la documentación de HeroUI v3. */
export const checkboxExamples: readonly ExampleDoc[] = [
  {
    title: 'Deshabilitado',
    description: 'isDisabled reduce la opacidad y bloquea la interacción.',
    preview: CheckboxDisabledExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function Disabled() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox isDisabled>Opción deshabilitada</Checkbox>
      <Checkbox isDisabled defaultSelected>Deshabilitada y marcada</Checkbox>
    </div>
  );
}`,
  },
  {
    title: 'Marcado por defecto',
    description: 'defaultSelected para el modo no controlado.',
    preview: CheckboxDefaultSelectedExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function DefaultSelected() {
  return <Checkbox defaultSelected>Aceptar términos y condiciones</Checkbox>;
}`,
  },
  {
    title: 'Controlado',
    description: 'isSelected + onChange(isSelected) para gobernar el estado.',
    preview: CheckboxControlledExample,
    code: `import { Checkbox } from "@ailu-ui/react";
import { useState } from "react";

export function Controlled() {
  const [isSelected, setSelected] = useState(true);

  return (
    <Checkbox isSelected={isSelected} onChange={setSelected}>
      Notificaciones por correo
    </Checkbox>
  );
}`,
  },
  {
    title: 'Indeterminado',
    description:
      'isIndeterminate muestra un guion; útil para "seleccionar todo" parcial.',
    preview: CheckboxIndeterminateExample,
    code: `import { Checkbox } from "@ailu-ui/react";
import { useState } from "react";

export function Indeterminate() {
  const [items, setItems] = useState([true, false, false]);
  const all = items.every(Boolean);
  const some = items.some(Boolean) && !all;

  return (
    <>
      <Checkbox
        isSelected={all}
        isIndeterminate={some}
        onChange={(next) => setItems(items.map(() => next))}
      >
        Todas las clases
      </Checkbox>

      <div className="ms-7 flex flex-col gap-3">
        {["Funcional", "Spinning", "Yoga"].map((name, i) => (
          <Checkbox
            key={name}
            isSelected={items[i]}
            onChange={(next) => setItems(items.map((v, j) => (j === i ? next : v)))}
          >
            {name}
          </Checkbox>
        ))}
      </div>
    </>
  );
}`,
  },
  {
    title: 'Etiqueta externa',
    description: 'Sin children: usa aria-label para el nombre accesible.',
    preview: CheckboxExternalLabelExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function ExternalLabel() {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="cb-external" className="text-sm font-medium">Socio activo</label>
      <Checkbox id="cb-external" aria-label="Socio activo" />
    </div>
  );
}`,
  },
  {
    title: 'Con descripción',
    description: 'description añade texto de ayuda alineado bajo la etiqueta.',
    preview: CheckboxDescriptionExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function WithDescription() {
  return (
    <Checkbox
      defaultSelected
      description="Te avisaremos 30 minutos antes de cada clase reservada."
    >
      Recordatorios push
    </Checkbox>
  );
}`,
  },
  {
    title: 'Render props',
    description: 'children como función recibe el estado del campo.',
    preview: CheckboxRenderPropsExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function RenderProps() {
  return (
    <Checkbox defaultSelected>
      {({ isSelected }) => (isSelected ? "Suscrito ✓" : "Sin suscripción")}
    </Checkbox>
  );
}`,
  },
  {
    title: 'Formulario',
    description: 'name, value e isRequired participan en el envío nativo.',
    preview: CheckboxFormExample,
    code: `import { Button, Checkbox } from "@ailu-ui/react";

export function FormIntegration() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        console.log(data.get("terms"));
      }}
    >
      <Checkbox name="terms" value="yes" isRequired>
        Acepto el reglamento del gimnasio
      </Checkbox>
      <Button size="sm" type="submit">Enviar</Button>
    </form>
  );
}`,
  },
  {
    title: 'Inválido',
    description:
      'isInvalid tiñe el control de rojo y muestra errorMessage bajo la etiqueta.',
    preview: CheckboxInvalidExample,
    code: `import { Checkbox } from "@ailu-ui/react";
import { useState } from "react";

export function Invalid() {
  const [isSelected, setSelected] = useState(false);

  return (
    <Checkbox
      isSelected={isSelected}
      onChange={setSelected}
      isInvalid={!isSelected}
      errorMessage="Debes aceptar el reglamento para continuar."
    >
      Acepto el reglamento
    </Checkbox>
  );
}`,
  },
  {
    title: 'Indicador personalizado',
    description: 'Compón Content · Control · Indicator para cambiar el icono.',
    preview: CheckboxCustomIndicatorExample,
    code: `import { Checkbox } from "@ailu-ui/react";
import { Heart } from "lucide-react";

export function CustomIndicator() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator>
            <Heart className="size-2.5 fill-current" />
          </Checkbox.Indicator>
        </Checkbox.Control>
        Añadir a favoritos
      </Checkbox.Content>
    </Checkbox>
  );
}`,
  },
  {
    title: 'Totalmente redondeado',
    description: 'Recuerda redondear también el relleno con before:rounded-full.',
    preview: CheckboxFullRoundedExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function FullRounded() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content>
        <Checkbox.Control className="rounded-full before:rounded-full">
          <Checkbox.Indicator />
        </Checkbox.Control>
        Control redondeado
      </Checkbox.Content>
    </Checkbox>
  );
}`,
  },
  {
    title: 'Variantes',
    description:
      'primary por defecto; secondary es de menor énfasis, para superficies.',
    preview: CheckboxVariantsExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-col gap-4">
      <Checkbox defaultSelected>Primary (por defecto)</Checkbox>

      <div className="rounded-2xl bg-muted p-4">
        <Checkbox variant="secondary">Secondary sobre superficie</Checkbox>
      </div>
    </div>
  );
}`,
  },
  {
    title: 'Render personalizado',
    description:
      'Checkbox.Content acepta className y children como función (isHovered, isPressed…).',
    preview: CheckboxCustomRenderExample,
    code: `import { Checkbox } from "@ailu-ui/react";

export function CustomRenderFunction() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content className="rounded-xl border border-border bg-card p-3 shadow-soft">
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        {({ isSelected, isHovered }) => (
          <span>
            {isSelected ? "Plan anual activo" : "Activar plan anual"}
            {isHovered ? " →" : ""}
          </span>
        )}
      </Checkbox.Content>
    </Checkbox>
  );
}`,
  },
];
