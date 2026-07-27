import { Avatar, Badge } from '@ailu-ui/react';
import { User } from 'lucide-react';

const row = 'flex flex-wrap items-center justify-center gap-3';

/** Uso básico. */
export function AvatarBasicExample() {
  return (
    <div className={row}>
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Alexis" />
      <Avatar fallback="AV" />
      <Avatar>
        <User className="size-4" />
      </Avatar>
    </div>
  );
}

/** Tamaños sm, md y lg. */
export function AvatarSizesExample() {
  return (
    <div className={row}>
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
    </div>
  );
}

/** Colores del respaldo. */
export function AvatarColorsExample() {
  return (
    <div className={row}>
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Avatar key={color} color={color} fallback="AV" />
      ))}
    </div>
  );
}

/** Variante soft: el respaldo colorea el fondo. */
export function AvatarSoftExample() {
  return (
    <div className={row}>
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Avatar key={color} variant="soft" color={color} fallback="AV" />
      ))}
    </div>
  );
}

/** Respaldo cuando la imagen falla. */
export function AvatarFallbackExample() {
  return (
    <div className={row}>
      <Avatar src="https://ejemplo.invalido/no-existe.png" fallback="AL" />
      <Avatar alt="Ana López" />
      <Avatar variant="soft" color="accent">
        <User className="size-4" />
      </Avatar>
    </div>
  );
}

/** Pila de avatares con contador. */
export function AvatarGroupExample() {
  return (
    <Avatar.Group max={3}>
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Uno" />
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Dos" />
      <Avatar src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="Tres" />
      <Avatar fallback="D4" />
      <Avatar fallback="D5" />
    </Avatar.Group>
  );
}

/** Con badge de estado. */
export function AvatarBadgeExample() {
  return (
    <div className={row}>
      <Badge.Anchor>
        <Avatar size="lg" src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E" alt="En línea" />
        <Badge variant="primary" color="success" placement="bottom-right" className="border-2 border-card" />
      </Badge.Anchor>
      <Badge.Anchor>
        <Avatar size="lg" fallback="12" />
        <Badge variant="primary" color="danger">3</Badge>
      </Badge.Anchor>
    </div>
  );
}

/** Pulsable, con animación al presionar. */
export function AvatarPressableExample() {
  return (
    <div className={row}>
      <Avatar
        isPressable
        size="lg"
        src="data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23465FFF%22/%3E%3Ccircle cx=%2240%22 cy=%2232%22 r=%2214%22 fill=%22%23fff%22/%3E%3Cpath d=%22M12 78c4-18 14-26 28-26s24 8 28 26z%22 fill=%22%23fff%22/%3E%3C/svg%3E"
        alt="Perfil"
        onPress={() => console.log('Avatar pressed')}
      />
      <Avatar isHoverable size="lg" variant="soft" color="accent" fallback="HV" />
    </div>
  );
}
