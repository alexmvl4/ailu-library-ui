import { useState } from 'react';
import { Avatar, Badge, Button } from '@ailu-ui/react';
import { Bell, Mail, ShoppingCart } from 'lucide-react';

const row = 'flex flex-wrap items-center justify-center gap-6';

/** Uso básico: badge anclado a un avatar. */
export function BadgeBasicExample() {
  return (
    <Badge.Anchor>
      <Avatar fallback="AV" size="lg" />
      <Badge variant="primary" color="danger">
        5
      </Badge>
    </Badge.Anchor>
  );
}

/** Los cinco colores semánticos. */
export function BadgeColorsExample() {
  const colors = ['default', 'accent', 'success', 'warning', 'danger'] as const;

  return (
    <div className={row}>
      {colors.map((color) => (
        <Badge.Anchor key={color}>
          <Avatar fallback="AV" />
          <Badge variant="primary" color={color}>
            9
          </Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}

/** Tamaños sm, md y lg. */
export function BadgeSizesExample() {
  return (
    <div className={row}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Badge.Anchor key={size}>
          <Avatar fallback="AV" size={size === 'sm' ? 'sm' : 'md'} />
          <Badge size={size} variant="primary" color="accent">
            {size === 'sm' ? '1' : size === 'md' ? '12' : '99+'}
          </Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}

/** Variantes primary, secondary y soft. */
export function BadgeVariantsExample() {
  return (
    <div className={row}>
      {(['primary', 'secondary', 'soft'] as const).map((variant) => (
        <Badge.Anchor key={variant}>
          <Avatar fallback="AV" />
          <Badge variant={variant} color="accent">
            8
          </Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}

/** Las cuatro posiciones respecto al ancla. */
export function BadgePlacementsExample() {
  const placements = [
    'top-right',
    'top-left',
    'bottom-right',
    'bottom-left',
  ] as const;

  return (
    <div className={row}>
      {placements.map((placement) => (
        <Badge.Anchor key={placement}>
          <Avatar fallback="AV" size="lg" />
          <Badge placement={placement} variant="primary" color="accent">
            3
          </Badge>
        </Badge.Anchor>
      ))}
    </div>
  );
}

/** Contenido: números, texto e iconos. */
export function BadgeContentExample() {
  return (
    <div className={row}>
      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Notificaciones">
          <Bell />
        </Button>
        <Badge variant="primary" color="danger">
          12
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Mensajes">
          <Mail />
        </Button>
        <Badge variant="primary" color="accent">
          Nuevo
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Carrito">
          <ShoppingCart />
        </Button>
        <Badge variant="soft" color="success">
          99+
        </Badge>
      </Badge.Anchor>
    </div>
  );
}

/** Sin contenido: punto de estado. */
export function BadgeDotExample() {
  return (
    <div className={row}>
      <Badge.Anchor>
        <Avatar fallback="ON" size="lg" />
        <Badge
          variant="primary"
          color="success"
          placement="bottom-right"
          className="border-2 border-card"
        />
      </Badge.Anchor>
      <Badge.Anchor>
        <Avatar fallback="OF" size="lg" />
        <Badge
          variant="primary"
          color="default"
          placement="bottom-right"
          className="border-2 border-card"
        />
      </Badge.Anchor>
      <Badge.Anchor>
        <Avatar fallback="BS" size="lg" />
        <Badge
          variant="primary"
          color="danger"
          placement="bottom-right"
          className="border-2 border-card"
        />
      </Badge.Anchor>
    </div>
  );
}

/** Badge pulsable con animación. */
export function BadgePressableExample() {
  const [count, setCount] = useState(3);

  return (
    <div className={row}>
      <Badge.Anchor>
        <Button isIconOnly variant="outline" aria-label="Notificaciones">
          <Bell />
        </Button>
        <Badge
          isPressable
          variant="primary"
          color="danger"
          onPress={() => setCount(0)}
        >
          {count}
        </Badge>
      </Badge.Anchor>
      <Badge isHoverable variant="soft" color="accent">
        Hoverable
      </Badge>
      <Button size="sm" variant="outline" onPress={() => setCount(count + 1)}>
        Sumar
      </Button>
    </div>
  );
}

/** Uso suelto, como etiqueta de estado. */
export function BadgeStandaloneExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="soft" color="accent">
        Beta
      </Badge>
      <Badge variant="soft" color="success">
        Activo
      </Badge>
      <Badge variant="soft" color="warning">
        Por vencer
      </Badge>
      <Badge variant="soft" color="danger">
        Vencido
      </Badge>
      <Badge variant="outline">Borrador</Badge>
    </div>
  );
}
