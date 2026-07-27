import { Avatar, Badge, Button, Card, Input } from '@ailu-ui/react';
import { ArrowRight, Calendar, Dumbbell, MapPin } from 'lucide-react';

/** Uso básico. */
export function CardBasicExample() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Plan Premium</Card.Title>
        <Card.Description>
          Acceso ilimitado a todas las clases.
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <p className="text-sm text-muted-foreground">
          Incluye evaluación física mensual y plan nutricional personalizado.
        </p>
      </Card.Content>
      <Card.Footer className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Detalles
        </Button>
        <Button size="sm">Contratar</Button>
      </Card.Footer>
    </Card>
  );
}

/** Los cuatro niveles de prominencia. */
export function CardVariantsExample() {
  const items: {
    variant: 'transparent' | 'default' | 'secondary' | 'tertiary';
    title: string;
    description: string;
  }[] = [
    {
      variant: 'transparent',
      title: 'Transparent',
      description: 'Prominencia mínima, fondo transparente.',
    },
    {
      variant: 'default',
      title: 'Default',
      description: 'Tarjeta estándar para la mayoría de casos.',
    },
    {
      variant: 'secondary',
      title: 'Secondary',
      description: 'Prominencia media para llamar la atención.',
    },
    {
      variant: 'tertiary',
      title: 'Tertiary',
      description: 'Prominencia alta para contenido destacado.',
    },
  ];

  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <Card key={item.variant} variant={item.variant}>
          <Card.Header>
            <Card.Title>{item.title}</Card.Title>
            <Card.Description>{item.description}</Card.Description>
          </Card.Header>
        </Card>
      ))}
    </div>
  );
}

/** Disposición horizontal. */
export function CardHorizontalExample() {
  return (
    <Card className="w-full max-w-md flex-row items-center gap-4">
      <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--primary)_14%,var(--card))] text-primary">
        <Dumbbell className="size-6" />
      </div>
      <Card.Content>
        <Card.Title>Funcional avanzado</Card.Title>
        <Card.Description>Martes y jueves · 19:00</Card.Description>
      </Card.Content>
      <Button isIconOnly variant="ghost" aria-label="Ver clase">
        <ArrowRight />
      </Button>
    </Card>
  );
}

/** Con avatar. */
export function CardAvatarExample() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      {[
        { name: 'Indie Hackers', initials: 'IH', members: '148 miembros', by: 'Martha' },
        { name: 'AI Builders', initials: 'AB', members: '362 miembros', by: 'John' },
      ].map((group) => (
        <Card key={group.name} variant="secondary">
          <Card.Header className="flex-row items-center gap-3">
            <Avatar fallback={group.initials} />
            <div className="flex flex-col">
              <Card.Title>{group.name}</Card.Title>
              <Card.Description>{group.members}</Card.Description>
            </div>
          </Card.Header>
          <Card.Footer className="justify-between">
            <span className="text-xs text-muted-foreground">
              Por {group.by}
            </span>
            <Button size="sm" variant="tertiary">
              Unirse
            </Button>
          </Card.Footer>
        </Card>
      ))}
    </div>
  );
}

/** Con imagen de cabecera. */
export function CardImageExample() {
  return (
    <Card className="w-full max-w-sm overflow-hidden p-0">
      <div className="relative h-36 bg-[linear-gradient(135deg,var(--primary),color-mix(in_srgb,var(--primary)_40%,#000))]">
        <Badge className="absolute top-3 left-3">Nuevo</Badge>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <Card.Header>
          <Card.Title>Reto 30 días</Card.Title>
          <Card.Description>
            Entrena con seguimiento diario y premios semanales.
          </Card.Description>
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
}

/** Con formulario. */
export function CardFormExample() {
  return (
    <Card className="w-full max-w-sm" variant="secondary">
      <Card.Header>
        <Card.Title>Iniciar sesión</Card.Title>
        <Card.Description>
          Introduce tus credenciales para acceder.
        </Card.Description>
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
}

/** Tarjeta pulsable con animación al presionar. */
export function CardPressableExample() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      <Card isPressable onPress={() => console.log('Card pressed')}>
        <Card.Header>
          <Card.Title>Pulsable</Card.Title>
          <Card.Description>
            Escala al presionar, se eleva al pasar el cursor y responde a
            Enter/Espacio.
          </Card.Description>
        </Card.Header>
      </Card>
      <Card isHoverable>
        <Card.Header>
          <Card.Title>Sólo hover</Card.Title>
          <Card.Description>
            isHoverable eleva la tarjeta sin hacerla pulsable.
          </Card.Description>
        </Card.Header>
      </Card>
    </div>
  );
}

/** Tarjeta como enlace. */
export function CardLinkExample() {
  return (
    <Card
      href="/components/button"
      variant="tertiary"
      className="w-full max-w-sm"
    >
      <Card.Header>
        <Card.Title className="flex items-center gap-2">
          <Calendar className="size-4" /> Ver componente Button
        </Card.Title>
        <Card.Description>
          Toda la tarjeta es un enlace navegable.
        </Card.Description>
      </Card.Header>
    </Card>
  );
}

/** children como función: estado de interacción. */
export function CardRenderPropsExample() {
  return (
    <Card isPressable className="w-full max-w-sm">
      {({ isHovered, isPressed }) => (
        <Card.Header>
          <Card.Title>
            {isPressed ? 'Presionada' : isHovered ? 'Suéltame' : 'Púlsame'}
          </Card.Title>
          <Card.Description>
            children recibe isHovered, isPressed e isFocusVisible.
          </Card.Description>
        </Card.Header>
      )}
    </Card>
  );
}
