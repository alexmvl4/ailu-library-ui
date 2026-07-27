import type { ExampleDoc } from '@/registry/components';
import {
  RadioCardsExample,
  RadioControlledExample,
  RadioCustomIndicatorExample,
  RadioCustomRenderExample,
  RadioDescriptionExample,
  RadioDisabledExample,
  RadioHorizontalExample,
  RadioUncontrolledExample,
  RadioValidationExample,
  RadioVariantsExample,
} from '@/components/previews/RadioExamples';

/** Ejemplos del RadioGroup, alineados con la documentación de HeroUI v3. */
export const radioExamples: readonly ExampleDoc[] = [
  {
    title: 'Indicador personalizado',
    description:
      'Compón Content · Control · Indicator para sustituir el punto interior.',
    preview: RadioCustomIndicatorExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";
import { Check } from "lucide-react";

export function CustomIndicator() {
  return (
    <RadioGroup label="Plan" defaultValue="premium">
      {["basico", "premium", "business"].map((plan) => (
        <Radio key={plan} value={plan}>
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator><Check className="size-3" /></Radio.Indicator>
            </Radio.Control>
            <span className="capitalize">{plan}</span>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Orientación horizontal',
    description: 'orientation="horizontal" coloca las opciones en fila.',
    preview: RadioHorizontalExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function HorizontalOrientation() {
  return (
    <RadioGroup label="Horario preferido" orientation="horizontal" defaultValue="manana">
      <Radio value="manana">Mañana</Radio>
      <Radio value="tarde">Tarde</Radio>
      <Radio value="noche">Noche</Radio>
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Controlado',
    description: 'value + onChange(value) para gobernar la selección.',
    preview: RadioControlledExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";
import { useState } from "react";

export function Controlled() {
  const [value, setValue] = useState("mensual");

  return (
    <RadioGroup label="Periodicidad" value={value} onChange={setValue}>
      <Radio value="mensual">Mensual</Radio>
      <Radio value="trimestral">Trimestral</Radio>
      <Radio value="anual">Anual</Radio>
    </RadioGroup>
  );
}`,
  },
  {
    title: 'No controlado',
    description:
      'defaultValue con onChange cuando sólo necesitas reaccionar a los cambios.',
    preview: RadioUncontrolledExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";
import { useState } from "react";

export function Uncontrolled() {
  const [last, setLast] = useState(null);

  return (
    <RadioGroup label="Sucursal" defaultValue="centro" onChange={setLast}>
      <Radio value="centro">Centro</Radio>
      <Radio value="norte">Norte</Radio>
      <Radio value="sur">Sur</Radio>
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Validación',
    description:
      'isRequired e isInvalid con errorMessage a nivel de grupo; el control se tiñe de rojo.',
    preview: RadioValidationExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";
import { useState } from "react";

export function Validation() {
  const [value, setValue] = useState(null);

  return (
    <RadioGroup
      label="Método de pago"
      isRequired
      value={value}
      onChange={setValue}
      isInvalid={!value}
      errorMessage="Selecciona un método de pago para continuar."
    >
      <Radio value="tarjeta">Tarjeta</Radio>
      <Radio value="efectivo">Efectivo</Radio>
      <Radio value="transferencia">Transferencia</Radio>
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Deshabilitado',
    description:
      'isDisabled en una opción concreta o en el grupo completo.',
    preview: RadioDisabledExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function Disabled() {
  return (
    <>
      <RadioGroup label="Opción deshabilitada" defaultValue="a">
        <Radio value="a">Disponible</Radio>
        <Radio value="b" isDisabled>Agotada</Radio>
      </RadioGroup>

      <RadioGroup label="Grupo deshabilitado" defaultValue="x" isDisabled>
        <Radio value="x">Plan actual</Radio>
        <Radio value="y">Otro plan</Radio>
      </RadioGroup>
    </>
  );
}`,
  },
  {
    title: 'Con descripción',
    description:
      'description en el grupo y en cada opción, alineada bajo la etiqueta.',
    preview: RadioDescriptionExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function WithDescription() {
  return (
    <RadioGroup
      label="Tipo de membresía"
      description="Puedes cambiarla en cualquier momento."
      defaultValue="full"
    >
      <Radio value="full" description="Acceso a todas las sedes y clases.">Full</Radio>
      <Radio value="basica" description="Sólo sede principal, horario matutino.">Básica</Radio>
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Variantes',
    description:
      'primary por defecto; secondary es de menor énfasis, para superficies.',
    preview: RadioVariantsExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-col gap-4">
      <RadioGroup label="Primary" defaultValue="a">
        <Radio value="a">Opción A</Radio>
        <Radio value="b">Opción B</Radio>
      </RadioGroup>

      <div className="rounded-2xl bg-muted p-4">
        <RadioGroup label="Secondary" variant="secondary" defaultValue="a">
          <Radio value="a">Opción A</Radio>
          <Radio value="b">Opción B</Radio>
        </RadioGroup>
      </div>
    </div>
  );
}`,
  },
  {
    title: 'Tarjetas seleccionables',
    description:
      'El Radio acepta className y expone data-selected para estilar toda la tarjeta.',
    preview: RadioCardsExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";
import { CreditCard, Truck, Wallet } from "lucide-react";

export function Cards() {
  const options = [
    { value: "express", label: "Envío exprés", icon: Truck, hint: "24 horas" },
    { value: "tarjeta", label: "Tarjeta", icon: CreditCard, hint: "Visa •••• 42" },
    { value: "saldo", label: "Saldo", icon: Wallet, hint: "$1,240 MXN" },
  ];

  return (
    <RadioGroup label="Entrega y pago" defaultValue="tarjeta">
      {options.map(({ value, label, icon: Icon, hint }) => (
        <Radio
          key={value}
          value={value}
          className="w-full rounded-xl border border-border bg-card p-3 shadow-soft data-[selected=true]:border-primary"
        >
          <Radio.Content className="w-full">
            <Radio.Control><Radio.Indicator /></Radio.Control>
            <Icon className="size-4 text-muted-foreground" />
            <span className="flex flex-col">
              {label}
              <span className="text-xs font-normal text-muted-foreground">{hint}</span>
            </span>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}`,
  },
  {
    title: 'Render personalizado',
    description:
      'children como función recibe el estado de la opción (isSelected, isDisabled…).',
    preview: RadioCustomRenderExample,
    code: `import { Radio, RadioGroup } from "@ailu-ui/react";

export function CustomRenderFunction() {
  return (
    <RadioGroup label="Nivel" defaultValue="intermedio">
      {["principiante", "intermedio", "avanzado"].map((level) => (
        <Radio key={level} value={level}>
          {({ isSelected }) => (
            <span className={isSelected ? "text-primary" : undefined}>
              {level}{isSelected ? " · actual" : ""}
            </span>
          )}
        </Radio>
      ))}
    </RadioGroup>
  );
}`,
  },
];
