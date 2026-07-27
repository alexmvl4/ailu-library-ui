import type { ExampleDoc } from '@/registry/components';
import {
  BadgeColorsExample,
  BadgeContentExample,
  BadgeDotExample,
  BadgePlacementsExample,
  BadgePressableExample,
  BadgeSizesExample,
  BadgeStandaloneExample,
  BadgeVariantsExample,
} from '@/components/previews/BadgeExamples';

/** Ejemplos del Badge, alineados con la documentación de HeroUI v3. */
export const badgeExamples: readonly ExampleDoc[] = [
  {
    title: 'Colores',
    description: 'default, accent, success, warning y danger.',
    preview: BadgeColorsExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function Colors() {
  return (
    <div className="flex gap-6">
      {["default", "accent", "success", "warning", "danger"].map((color) => (
        <Badge.Anchor key={color}>
          <Avatar fallback="AV" />
          <Badge variant="primary" color={color}>9</Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Tamaños',
    description: 'sm, md y lg cambian alto mínimo, radio y tipografía.',
    preview: BadgeSizesExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function Sizes() {
  return (
    <div className="flex gap-6">
      <Badge.Anchor><Avatar fallback="AV" size="sm" /><Badge size="sm" variant="primary" color="accent">1</Badge></Badge.Anchor>
      <Badge.Anchor><Avatar fallback="AV" /><Badge size="md" variant="primary" color="accent">12</Badge></Badge.Anchor>
      <Badge.Anchor><Avatar fallback="AV" /><Badge size="lg" variant="primary" color="accent">99+</Badge></Badge.Anchor>
    </div>
  );
}`,
  },
  {
    title: 'Variantes',
    description: 'primary rellena, secondary usa fondo neutro y soft atenúa.',
    preview: BadgeVariantsExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex gap-6">
      {["primary", "secondary", "soft"].map((variant) => (
        <Badge.Anchor key={variant}>
          <Avatar fallback="AV" />
          <Badge variant={variant} color="accent">8</Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Posiciones',
    description:
      'placement coloca el badge en cualquiera de las cuatro esquinas del ancla.',
    preview: BadgePlacementsExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function Placements() {
  return (
    <div className="flex gap-6">
      {["top-right", "top-left", "bottom-right", "bottom-left"].map((placement) => (
        <Badge.Anchor key={placement}>
          <Avatar fallback="AV" size="lg" />
          <Badge placement={placement} variant="primary" color="accent">3</Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Con contenido',
    description: 'Admite números, texto e iconos sobre cualquier ancla.',
    preview: BadgeContentExample,
    code: `import { Badge, Button } from "@ailu-ui/react";
import { Bell, Mail, ShoppingCart } from "lucide-react";

export function WithContent() {
  return (
    <div className="flex gap-6">
      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Notificaciones"><Bell /></Button>
        <Badge variant="primary" color="danger">12</Badge>
      </Badge.Anchor>

      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Mensajes"><Mail /></Button>
        <Badge variant="primary" color="accent">Nuevo</Badge>
      </Badge.Anchor>

      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Carrito"><ShoppingCart /></Button>
        <Badge variant="soft" color="success">99+</Badge>
      </Badge.Anchor>
    </div>
  );
}`,
  },
  {
    title: 'Punto de estado',
    description:
      'Sin children el badge se convierte en un punto: en línea, ausente, ocupado…',
    preview: BadgeDotExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function DotBadge() {
  return (
    <Badge.Anchor>
      <Avatar fallback="ON" size="lg" />
      <Badge
        variant="primary"
        color="success"
        placement="bottom-right"
        className="border-2 border-card"
      />
    </Badge.Anchor>
  );
}`,
  },
  {
    title: 'Pulsable y hover',
    description:
      'isPressable da foco, teclado y escala 0.95 al presionar; isHoverable sólo reacciona al cursor.',
    preview: BadgePressableExample,
    code: `import { Badge, Button } from "@ailu-ui/react";
import { Bell } from "lucide-react";
import { useState } from "react";

export function Pressable() {
  const [count, setCount] = useState(3);

  return (
    <Badge.Anchor>
      <Button isIconOnly variant="outline" aria-label="Notificaciones"><Bell /></Button>
      <Badge isPressable variant="primary" color="danger" onPress={() => setCount(0)}>
        {count}
      </Badge>
    </Badge.Anchor>
  );
}`,
  },
  {
    title: 'Suelto',
    description:
      'Fuera de un Badge.Anchor el badge fluye en línea. Para etiquetas de contenido usa mejor Chip.',
    preview: BadgeStandaloneExample,
    code: `import { Badge } from "@ailu-ui/react";

export function Standalone() {
  return (
    <div className="flex gap-2">
      <Badge variant="soft" color="accent">Beta</Badge>
      <Badge variant="soft" color="success">Activo</Badge>
      <Badge variant="soft" color="warning">Por vencer</Badge>
      <Badge variant="soft" color="danger">Vencido</Badge>
      <Badge variant="outline">Borrador</Badge>
    </div>
  );
}`,
  },
];
