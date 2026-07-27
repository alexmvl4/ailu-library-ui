import type { ExampleDoc } from '@/registry/components';
import {
  CardAvatarExample,
  CardFormExample,
  CardHorizontalExample,
  CardImageExample,
  CardLinkExample,
  CardPressableExample,
  CardRenderPropsExample,
  CardVariantsExample,
} from '@/components/previews/CardExamples';

/** Ejemplos de Card, alineados con la documentación de HeroUI v3. */
export const cardExamples: readonly ExampleDoc[] = [
  {
    title: 'Variantes',
    description:
      'Cuatro niveles de prominencia: transparent, default, secondary y tertiary.',
    preview: CardVariantsExample,
    code: `import { Card } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Card variant="transparent">
        <Card.Header>
          <Card.Title>Transparent</Card.Title>
          <Card.Description>Prominencia mínima, fondo transparente.</Card.Description>
        </Card.Header>
      </Card>

      <Card variant="default">
        <Card.Header>
          <Card.Title>Default</Card.Title>
          <Card.Description>Tarjeta estándar para la mayoría de casos.</Card.Description>
        </Card.Header>
      </Card>

      <Card variant="secondary">
        <Card.Header>
          <Card.Title>Secondary</Card.Title>
          <Card.Description>Prominencia media para llamar la atención.</Card.Description>
        </Card.Header>
      </Card>

      <Card variant="tertiary">
        <Card.Header>
          <Card.Title>Tertiary</Card.Title>
          <Card.Description>Prominencia alta para contenido destacado.</Card.Description>
        </Card.Header>
      </Card>
    </div>
  );
}`,
  },
  {
    title: 'Disposición horizontal',
    description: 'flex-row en la tarjeta para alinear icono, contenido y acción.',
    preview: CardHorizontalExample,
    code: `import { Button, Card } from "@ailu-ui/react";
import { ArrowRight, Dumbbell } from "lucide-react";

export function HorizontalLayout() {
  return (
    <Card className="flex-row items-center gap-4">
      <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--primary)_14%,var(--card))] text-primary">
        <Dumbbell className="size-6" />
      </div>
      <Card.Content>
        <Card.Title>Funcional avanzado</Card.Title>
        <Card.Description>Martes y jueves · 19:00</Card.Description>
      </Card.Content>
      <Button isIconOnly variant="ghost" aria-label="Ver clase"><ArrowRight /></Button>
    </Card>
  );
}`,
  },
  {
    title: 'Con avatar',
    description: 'Cabecera en fila con Avatar, título y descripción.',
    preview: CardAvatarExample,
    code: `import { Avatar, Button, Card } from "@ailu-ui/react";

export function WithAvatar() {
  return (
    <Card variant="secondary">
      <Card.Header className="flex-row items-center gap-3">
        <Avatar fallback="IH" />
        <div className="flex flex-col">
          <Card.Title>Indie Hackers</Card.Title>
          <Card.Description>148 miembros</Card.Description>
        </div>
      </Card.Header>
      <Card.Footer className="justify-between">
        <span className="text-xs text-muted-foreground">Por Martha</span>
        <Button size="sm" variant="tertiary">Unirse</Button>
      </Card.Footer>
    </Card>
  );
}`,
  },
  {
    title: 'Con imagen',
    description:
      'Quita el padding con p-0 y añade overflow-hidden para que la imagen llegue al borde.',
    preview: CardImageExample,
    code: `import { Badge, Button, Card } from "@ailu-ui/react";
import { MapPin } from "lucide-react";

export function WithImages() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="relative h-36 bg-[linear-gradient(135deg,var(--primary),color-mix(in_srgb,var(--primary)_40%,#000))]">
        <Badge className="absolute top-3 left-3">Nuevo</Badge>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <Card.Header>
          <Card.Title>Reto 30 días</Card.Title>
          <Card.Description>Entrena con seguimiento diario y premios semanales.</Card.Description>
        </Card.Header>
        <Card.Footer className="justify-between">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" /> Sede Centro
          </span>
          <Button size="sm">Apuntarme</Button>
        </Card.Footer>
      </div>
    </Card>
  );
}`,
  },
  {
    title: 'Con formulario',
    description: 'Card.Content agrupa los campos; el footer aloja la acción.',
    preview: CardFormExample,
    code: `import { Button, Card, Input } from "@ailu-ui/react";

export function WithForm() {
  return (
    <Card variant="secondary">
      <Card.Header>
        <Card.Title>Iniciar sesión</Card.Title>
        <Card.Description>Introduce tus credenciales para acceder.</Card.Description>
      </Card.Header>
      <Card.Content className="gap-3">
        <Input label="Correo" type="email" placeholder="socio@gimnasio.mx" />
        <Input label="Contraseña" type="password" placeholder="••••••••" />
      </Card.Content>
      <Card.Footer>
        <Button fullWidth>Entrar</Button>
      </Card.Footer>
    </Card>
  );
}`,
  },
  {
    title: 'Pulsable y hover',
    description:
      'isPressable escala al presionar (0.98), da foco y responde a Enter/Espacio; isHoverable sólo eleva.',
    preview: CardPressableExample,
    code: `import { Card } from "@ailu-ui/react";

export function Pressable() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Card isPressable onPress={() => console.log("Card pressed")}>
        <Card.Header>
          <Card.Title>Pulsable</Card.Title>
          <Card.Description>Escala al presionar y se eleva al pasar el cursor.</Card.Description>
        </Card.Header>
      </Card>

      <Card isHoverable>
        <Card.Header>
          <Card.Title>Sólo hover</Card.Title>
          <Card.Description>isHoverable eleva la tarjeta sin hacerla pulsable.</Card.Description>
        </Card.Header>
      </Card>
    </div>
  );
}`,
  },
  {
    title: 'Como enlace',
    description: 'Con href la tarjeta se renderiza como <a> y conserva la animación.',
    preview: CardLinkExample,
    code: `import { Card } from "@ailu-ui/react";
import { Calendar } from "lucide-react";

export function AsLink() {
  return (
    <Card href="/components/button" variant="tertiary">
      <Card.Header>
        <Card.Title className="flex items-center gap-2">
          <Calendar className="size-4" /> Ver componente Button
        </Card.Title>
        <Card.Description>Toda la tarjeta es un enlace navegable.</Card.Description>
      </Card.Header>
    </Card>
  );
}`,
  },
  {
    title: 'Render props',
    description:
      'children como función recibe isHovered, isPressed e isFocusVisible.',
    preview: CardRenderPropsExample,
    code: `import { Card } from "@ailu-ui/react";

export function RenderProps() {
  return (
    <Card isPressable>
      {({ isHovered, isPressed }) => (
        <Card.Header>
          <Card.Title>
            {isPressed ? "Presionada" : isHovered ? "Suéltame" : "Púlsame"}
          </Card.Title>
          <Card.Description>children recibe el estado de interacción.</Card.Description>
        </Card.Header>
      )}
    </Card>
  );
}`,
  },
];
