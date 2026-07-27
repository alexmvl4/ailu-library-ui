import type { ExampleDoc } from '@/registry/components';
import {
  ChipClosableExample,
  ChipColorsExample,
  ChipDisabledExample,
  ChipIconsExample,
  ChipPressableExample,
  ChipSizesExample,
  ChipStatusesExample,
  ChipVariantsExample,
} from '@/components/previews/ChipExamples';

/** Ejemplos del Chip, alineados con la documentación de HeroUI v3. */
export const chipExamples: readonly ExampleDoc[] = [
  {
    title: 'Colores',
    description: 'default, accent, success, warning y danger.',
    preview: ChipColorsExample,
    code: `import { Chip } from "@ailu-ui/react";

export function Colors() {
  return (
    <div className="flex gap-2">
      <Chip color="default">Default</Chip>
      <Chip color="accent">Accent</Chip>
      <Chip color="success">Success</Chip>
      <Chip color="warning">Warning</Chip>
      <Chip color="danger">Danger</Chip>
    </div>
  );
}`,
  },
  {
    title: 'Variantes',
    description:
      'primary rellena, secondary lleva borde, tertiary es transparente y soft atenúa el fondo.',
    preview: ChipVariantsExample,
    code: `import { Chip } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-col gap-3">
      {["primary", "secondary", "tertiary", "soft"].map((variant) => (
        <div key={variant} className="flex gap-2">
          {["default", "accent", "success", "warning", "danger"].map((color) => (
            <Chip key={color} variant={variant} color={color}>{variant}</Chip>
          ))}
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Tamaños',
    description: 'sm, md y lg ajustan padding y tipografía.',
    preview: ChipSizesExample,
    code: `import { Chip } from "@ailu-ui/react";

export function Sizes() {
  return (
    <div className="flex items-center gap-2">
      <Chip size="sm" variant="soft" color="accent">Small</Chip>
      <Chip size="md" variant="soft" color="accent">Medium</Chip>
      <Chip size="lg" variant="soft" color="accent">Large</Chip>
    </div>
  );
}`,
  },
  {
    title: 'Con iconos',
    description: 'startContent y endContent para iconos o adornos.',
    preview: ChipIconsExample,
    code: `import { Chip } from "@ailu-ui/react";
import { Check, Clock, Sparkles, TriangleAlert } from "lucide-react";

export function WithIcons() {
  return (
    <div className="flex gap-2">
      <Chip variant="soft" color="accent" startContent={<Sparkles />}>Novedad</Chip>
      <Chip variant="soft" color="success" startContent={<Check />}>Completado</Chip>
      <Chip variant="soft" color="warning" startContent={<Clock />}>Pendiente</Chip>
      <Chip variant="soft" color="danger" startContent={<TriangleAlert />}>Fallido</Chip>
    </div>
  );
}`,
  },
  {
    title: 'Estados',
    description: 'Punto de color como startContent para indicar estado.',
    preview: ChipStatusesExample,
    code: `import { Chip } from "@ailu-ui/react";

export function Statuses() {
  const statuses = [
    { label: "Activo", color: "success" },
    { label: "Pendiente", color: "warning" },
    { label: "Inactivo", color: "default" },
    { label: "Bloqueado", color: "danger" },
  ];

  return (
    <div className="flex gap-2">
      {statuses.map((status) => (
        <Chip
          key={status.label}
          variant="soft"
          color={status.color}
          startContent={<span className="size-1.5 rounded-full bg-current opacity-70" />}
        >
          {status.label}
        </Chip>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Con cierre',
    description: 'onClose añade un botón para quitar el chip.',
    preview: ChipClosableExample,
    code: `import { Chip } from "@ailu-ui/react";
import { useState } from "react";

export function Closable() {
  const [tags, setTags] = useState(["Boxeo", "CrossFit", "Yoga", "Spinning"]);

  return (
    <div className="flex gap-2">
      {tags.map((tag) => (
        <Chip
          key={tag}
          variant="soft"
          color="accent"
          onClose={() => setTags(tags.filter((t) => t !== tag))}
        >
          {tag}
        </Chip>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Pulsable',
    description:
      'isPressable da foco, teclado y escala 0.95 al presionar; ideal para filtros.',
    preview: ChipPressableExample,
    code: `import { Chip } from "@ailu-ui/react";
import { useState } from "react";

export function Pressable() {
  const options = ["Todos", "Mañana", "Tarde", "Noche"];
  const [active, setActive] = useState("Todos");

  return (
    <div className="flex gap-2">
      {options.map((option) => (
        <Chip
          key={option}
          isPressable
          size="lg"
          variant={active === option ? "primary" : "secondary"}
          color={active === option ? "accent" : "default"}
          onPress={() => setActive(option)}
        >
          {option}
        </Chip>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Deshabilitado',
    description: 'isDisabled atenúa el chip y anula la interacción.',
    preview: ChipDisabledExample,
    code: `import { Chip } from "@ailu-ui/react";

export function Disabled() {
  return (
    <div className="flex gap-2">
      <Chip isDisabled variant="soft" color="accent">No disponible</Chip>
      <Chip isDisabled isPressable variant="primary" color="accent">Pulsable deshabilitado</Chip>
    </div>
  );
}`,
  },
];
