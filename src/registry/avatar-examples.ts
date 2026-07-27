import type { ExampleDoc } from '@/registry/components';
import {
  AvatarBadgeExample,
  AvatarColorsExample,
  AvatarFallbackExample,
  AvatarGroupExample,
  AvatarPressableExample,
  AvatarSizesExample,
  AvatarSoftExample,
} from '@/components/previews/AvatarExamples';

/** Ejemplos de Avatar, alineados con la documentación de HeroUI v3. */
export const avatarExamples: readonly ExampleDoc[] = [
  {
    title: 'Tamaños',
    description: 'sm (32px), md (40px) y lg (48px).',
    preview: AvatarSizesExample,
    code: `import { Avatar } from "@ailu-ui/react";

export function Sizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
    </div>
  );
}`,
  },
  {
    title: 'Colores',
    description: 'El color tiñe el texto del respaldo.',
    preview: AvatarColorsExample,
    code: `import { Avatar } from "@ailu-ui/react";

export function Colors() {
  return (
    <div className="flex gap-3">
      {["default", "accent", "success", "warning", "danger"].map((color) => (
        <Avatar key={color} color={color} fallback="AV" />
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Variante soft',
    description: 'soft colorea también el fondo del respaldo.',
    preview: AvatarSoftExample,
    code: `import { Avatar } from "@ailu-ui/react";

export function Soft() {
  return (
    <div className="flex gap-3">
      {["default", "accent", "success", "warning", "danger"].map((color) => (
        <Avatar key={color} variant="soft" color={color} fallback="AV" />
      ))}
    </div>
  );
}`,
  },
  {
    title: 'Respaldo',
    description: 'Si la imagen falla se muestra fallback, las iniciales de alt o un icono.',
    preview: AvatarFallbackExample,
    code: `import { Avatar } from "@ailu-ui/react";
import { User } from "lucide-react";

export function Fallback() {
  return (
    <div className="flex gap-3">
      <Avatar src="https://ejemplo.invalido/no-existe.png" fallback="AL" />
      <Avatar alt="Ana López" />
      <Avatar variant="soft" color="accent"><User className="size-4" /></Avatar>
    </div>
  );
}`,
  },
  {
    title: 'Grupo',
    description: 'Avatar.Group solapa los avatares y resume el resto con max.',
    preview: AvatarGroupExample,
    code: `import { Avatar } from "@ailu-ui/react";

export function Group() {
  return (
    <Avatar.Group max={3}>
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Uno" />
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Dos" />
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Tres" />
      <Avatar fallback="D4" />
      <Avatar fallback="D5" />
    </Avatar.Group>
  );
}`,
  },
  {
    title: 'Con badge',
    description: 'Combínalo con Badge.Anchor para estados o contadores.',
    preview: AvatarBadgeExample,
    code: `import { Avatar, Badge } from "@ailu-ui/react";

export function WithBadge() {
  return (
    <Badge.Anchor>
      <Avatar size="lg" src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="En línea" />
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
    description: 'isPressable escala a 0.95 al presionar; isHoverable sólo eleva.',
    preview: AvatarPressableExample,
    code: `import { Avatar } from "@ailu-ui/react";

export function Pressable() {
  return (
    <div className="flex gap-3">
      <Avatar
        isPressable
        size="lg"
        src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E"
        alt="Perfil"
        onPress={() => console.log("Avatar pressed")}
      />
      <Avatar isHoverable size="lg" variant="soft" color="accent" fallback="HV" />
    </div>
  );
}`,
  },
];
