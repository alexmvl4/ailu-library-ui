import type { ExampleDoc } from '@/registry/components';
import {
  AlertActionExample,
  AlertColorsExample,
  AlertCompositionExample,
  AlertIconExample,
  AlertVariantsExample,
} from '@/components/previews/AlertExamples';

/** Ejemplos de Alert, alineados con la documentación de HeroUI v3. */
export const alertExamples: readonly ExampleDoc[] = [
  {
    title: 'Colores',
    description: 'default, accent, success, warning y danger.',
    preview: AlertColorsExample,
    code: `import { Alert } from "@ailu-ui/react";

export function Colors() {
  return (
    <div className="flex flex-col gap-3">
      <Alert color="default" title="Información" description="Mensaje neutro del sistema." />
      <Alert color="accent" title="Novedad" description="Ya puedes reservar desde la app." />
      <Alert color="success" title="Pago recibido" description="Tu membresía está activa." />
      <Alert color="warning" title="Por vencer" description="Tu plan caduca en 3 días." />
      <Alert color="danger" title="Pago rechazado" description="Actualiza tu método de pago." />
    </div>
  );
}`,
  },
  {
    title: 'Variantes',
    description: 'surface con sombra, soft con fondo teñido y outline sólo borde.',
    preview: AlertVariantsExample,
    code: `import { Alert } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-col gap-3">
      <Alert variant="surface" color="accent" title="Surface" description="Fondo de tarjeta con sombra." />
      <Alert variant="soft" color="accent" title="Soft" description="Fondo teñido del color." />
      <Alert variant="outline" color="accent" title="Outline" description="Sólo borde, sin relleno." />
    </div>
  );
}`,
  },
  {
    title: 'Icono',
    description: 'icon sustituye el indicador; hideIcon lo quita.',
    preview: AlertIconExample,
    code: `import { Alert } from "@ailu-ui/react";
import { Rocket } from "lucide-react";

export function CustomIcon() {
  return (
    <div className="flex flex-col gap-3">
      <Alert color="accent" icon={<Rocket className="size-4" />} title="Nueva versión" description="Actualiza para probarla." />
      <Alert hideIcon color="default" title="Sin indicador" description="hideIcon oculta el icono." />
    </div>
  );
}`,
  },
  {
    title: 'Acción y cierre',
    description: 'action añade un control a la derecha; onClose muestra la equis.',
    preview: AlertActionExample,
    code: `import { Alert, Button } from "@ailu-ui/react";
import { useState } from "react";

export function WithAction() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <Alert
        color="warning"
        title="Quedan 2 créditos"
        description="Amplía tu plan para seguir reservando."
        action={<Button size="sm" variant="tertiary">Ampliar</Button>}
      />
      {visible ? (
        <Alert
          color="success"
          title="Reserva confirmada"
          description="Te esperamos el martes a las 19:00."
          onClose={() => setVisible(false)}
        />
      ) : null}
    </div>
  );
}`,
  },
  {
    title: 'Composición',
    description: 'Alert.Title y Alert.Description para armar el contenido a mano.',
    preview: AlertCompositionExample,
    code: `import { Alert } from "@ailu-ui/react";

export function Composition() {
  return (
    <Alert color="danger" variant="soft">
      <Alert.Title>No pudimos cobrar tu mensualidad</Alert.Title>
      <Alert.Description>
        Intentamos el cargo 3 veces. Revisa tu tarjeta para no perder el acceso.
      </Alert.Description>
    </Alert>
  );
}`,
  },
];
