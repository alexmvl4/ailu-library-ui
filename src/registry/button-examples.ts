import type { ExampleDoc } from '@/registry/components';
import {
  ButtonCustomRenderExample,
  ButtonDisabledExample,
  ButtonFullWidthExample,
  ButtonIconOnlyExample,
  ButtonLoadingExample,
  ButtonLoadingStateExample,
  ButtonSizesExample,
  ButtonSocialExample,
  ButtonVariantsExample,
  ButtonWithIconsExample,
} from '@/components/previews/ButtonExamples';

/** Ejemplos del Button, alineados con la documentación de HeroUI v3. */
export const buttonExamples: readonly ExampleDoc[] = [
  {
    title: 'Variantes',
    description:
      'Siete estilos de énfasis: primary, secondary, tertiary, outline, ghost, danger y danger-soft.',
    preview: ButtonVariantsExample,
    code: `import { Button } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-soft">Danger Soft</Button>
    </div>
  );
}`,
  },
  {
    title: 'Con iconos',
    description:
      'Cualquier <svg> hijo se dimensiona y alinea solo; ponlo antes o después del texto.',
    preview: ButtonWithIconsExample,
    code: `import { Button } from "@ailu-ui/react";
import { Mail, Plus, Search, Trash2 } from "lucide-react";

export function WithIcons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline"><Search /> Search</Button>
      <Button><Plus /> Add Member</Button>
      <Button variant="tertiary">Email <Mail /></Button>
      <Button variant="danger-soft"><Trash2 /> Delete</Button>
    </div>
  );
}`,
  },
  {
    title: 'Sólo icono',
    description:
      'Con isIconOnly el botón se vuelve cuadrado. Añade siempre aria-label.',
    preview: ButtonIconOnlyExample,
    code: `import { Button } from "@ailu-ui/react";
import { MoreHorizontal, Settings, Trash2 } from "lucide-react";

export function IconOnly() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button isIconOnly variant="ghost" aria-label="Más opciones">
        <MoreHorizontal />
      </Button>
      <Button isIconOnly variant="outline" aria-label="Ajustes">
        <Settings />
      </Button>
      <Button isIconOnly variant="danger" aria-label="Eliminar">
        <Trash2 />
      </Button>
    </div>
  );
}`,
  },
  {
    title: 'Cargando',
    description:
      'isPending muestra el spinner integrado y bloquea la interacción.',
    preview: ButtonLoadingExample,
    code: `import { Button } from "@ailu-ui/react";

export function Loading() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button isPending>Uploading...</Button>
      <Button variant="outline" isPending>Guardando</Button>
    </div>
  );
}`,
  },
  {
    title: 'Estado de carga',
    description: 'isPending controlado desde el evento onPress.',
    preview: ButtonLoadingStateExample,
    code: `import { Button } from "@ailu-ui/react";
import { Paperclip } from "lucide-react";
import { useState } from "react";

export function LoadingState() {
  const [isPending, setPending] = useState(false);

  const upload = () => {
    setPending(true);
    setTimeout(() => setPending(false), 2000);
  };

  return (
    <Button isPending={isPending} onPress={upload}>
      {isPending ? null : <Paperclip />}
      {isPending ? "Uploading..." : "Upload File"}
    </Button>
  );
}`,
  },
  {
    title: 'Tamaños',
    description:
      'sm, md y lg. La escala al presionar se atenúa a mayor tamaño (0.98 / 0.97 / 0.96).',
    preview: ButtonSizesExample,
    code: `import { Button } from "@ailu-ui/react";

export function Sizes() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}`,
  },
  {
    title: 'Ancho completo',
    description: 'fullWidth estira el botón al ancho de su contenedor.',
    preview: ButtonFullWidthExample,
    code: `import { Button } from "@ailu-ui/react";
import { Plus } from "lucide-react";

export function FullWidth() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button fullWidth>Primary Button</Button>
      <Button fullWidth variant="outline"><Plus /> With Icon</Button>
    </div>
  );
}`,
  },
  {
    title: 'Deshabilitado',
    description:
      'isDisabled (o el disabled nativo) reduce la opacidad y anula los eventos.',
    preview: ButtonDisabledExample,
    code: `import { Button } from "@ailu-ui/react";

export function Disabled() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button isDisabled>Primary</Button>
      <Button variant="secondary" isDisabled>Secondary</Button>
      <Button variant="tertiary" isDisabled>Tertiary</Button>
      <Button variant="outline" isDisabled>Outline</Button>
      <Button variant="ghost" isDisabled>Ghost</Button>
      <Button variant="danger" isDisabled>Danger</Button>
    </div>
  );
}`,
  },
  {
    title: 'Botones sociales',
    description: 'Composición típica de acceso con proveedores externos.',
    preview: ButtonSocialExample,
    code: `import { Button } from "@ailu-ui/react";
import { FaApple, FaGithub, FaGoogle } from "react-icons/fa6";

export function Social() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Button variant="outline" fullWidth><FaGoogle /> Sign in with Google</Button>
      <Button variant="outline" fullWidth><FaGithub /> Sign in with GitHub</Button>
      <Button variant="outline" fullWidth><FaApple /> Sign in with Apple</Button>
    </div>
  );
}`,
  },
  {
    title: 'Render personalizado',
    description:
      'children como función recibe el estado del botón (isPressed, isHovered, isFocusVisible…).',
    preview: ButtonCustomRenderExample,
    code: `import { Button } from "@ailu-ui/react";

export function CustomRenderFunction() {
  return (
    <Button variant="tertiary">
      {({ isPressed, isHovered }) =>
        isPressed ? "¡Presionado!" : isHovered ? "Suéltame" : "Press me"
      }
    </Button>
  );
}`,
  },
];
