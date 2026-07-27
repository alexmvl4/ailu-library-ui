import { useState } from 'react';
import { Button } from '@ailu-ui/react';
import {
  Mail,
  MoreHorizontal,
  Paperclip,
  Plus,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import { FaApple, FaGithub, FaGoogle } from 'react-icons/fa6';

/** Uso básico. */
export function ButtonBasicExample() {
  return <Button onPress={() => console.log('Button pressed')}>Click me</Button>;
}

/** Todas las variantes visuales. */
export function ButtonVariantsExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-soft">Danger Soft</Button>
    </div>
  );
}

/** Iconos al inicio o al final del contenido. */
export function ButtonWithIconsExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline">
        <Search /> Search
      </Button>
      <Button>
        <Plus /> Add Member
      </Button>
      <Button variant="tertiary">
        Email <Mail />
      </Button>
      <Button variant="danger-soft">
        <Trash2 /> Delete
      </Button>
    </div>
  );
}

/** Botones cuadrados de sólo icono. */
export function ButtonIconOnlyExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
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
}

/** Estado de carga permanente. */
export function ButtonLoadingExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button isPending>Uploading...</Button>
      <Button variant="outline" isPending>
        Guardando
      </Button>
    </div>
  );
}

/** Estado de carga disparado por el usuario. */
export function ButtonLoadingStateExample() {
  const [isPending, setPending] = useState(false);

  const upload = () => {
    setPending(true);
    setTimeout(() => setPending(false), 2000);
  };

  return (
    <Button isPending={isPending} onPress={upload}>
      {isPending ? null : <Paperclip />}
      {isPending ? 'Uploading...' : 'Upload File'}
    </Button>
  );
}

/** Tamaños disponibles. */
export function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

/** Ancho completo del contenedor. */
export function ButtonFullWidthExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button fullWidth>Primary Button</Button>
      <Button fullWidth variant="outline">
        <Plus /> With Icon
      </Button>
    </div>
  );
}

/** Estado deshabilitado en cada variante. */
export function ButtonDisabledExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button isDisabled>Primary</Button>
      <Button variant="secondary" isDisabled>
        Secondary
      </Button>
      <Button variant="tertiary" isDisabled>
        Tertiary
      </Button>
      <Button variant="outline" isDisabled>
        Outline
      </Button>
      <Button variant="ghost" isDisabled>
        Ghost
      </Button>
      <Button variant="danger" isDisabled>
        Danger
      </Button>
    </div>
  );
}

/** Botones de acceso social. */
export function ButtonSocialExample() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Button variant="outline" fullWidth>
        <FaGoogle /> Sign in with Google
      </Button>
      <Button variant="outline" fullWidth>
        <FaGithub /> Sign in with GitHub
      </Button>
      <Button variant="outline" fullWidth>
        <FaApple /> Sign in with Apple
      </Button>
    </div>
  );
}

/** children como función: acceso al estado interno del botón. */
export function ButtonCustomRenderExample() {
  return (
    <Button variant="tertiary">
      {({ isPressed, isHovered }) =>
        isPressed ? '¡Presionado!' : isHovered ? 'Suéltame' : 'Press me'
      }
    </Button>
  );
}
