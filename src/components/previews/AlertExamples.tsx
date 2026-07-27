import { useState } from 'react';
import { Alert, Button } from '@ailu-ui/react';
import { Rocket } from 'lucide-react';

const stack = 'flex w-full max-w-lg flex-col gap-3';

/** Uso básico. */
export function AlertBasicExample() {
  return (
    <div className="w-full max-w-lg">
      <Alert
        color="accent"
        title="Tu plan se renueva en 3 días"
        description="Puedes cambiarlo o cancelarlo desde tu perfil."
      />
    </div>
  );
}

/** Colores semánticos. */
export function AlertColorsExample() {
  return (
    <div className={stack}>
      <Alert color="default" title="Información" description="Mensaje neutro del sistema." />
      <Alert color="accent" title="Novedad" description="Ya puedes reservar desde la app." />
      <Alert color="success" title="Pago recibido" description="Tu membresía está activa." />
      <Alert color="warning" title="Por vencer" description="Tu plan caduca en 3 días." />
      <Alert color="danger" title="Pago rechazado" description="Actualiza tu método de pago." />
    </div>
  );
}

/** Variantes surface, soft y outline. */
export function AlertVariantsExample() {
  return (
    <div className={stack}>
      <Alert variant="surface" color="accent" title="Surface" description="Fondo de tarjeta con sombra." />
      <Alert variant="soft" color="accent" title="Soft" description="Fondo teñido del color." />
      <Alert variant="outline" color="accent" title="Outline" description="Sólo borde, sin relleno." />
    </div>
  );
}

/** Icono personalizado o sin icono. */
export function AlertIconExample() {
  return (
    <div className={stack}>
      <Alert color="accent" icon={<Rocket className="size-4" />} title="Nueva versión" description="Actualiza para probarla." />
      <Alert hideIcon color="default" title="Sin indicador" description="hideIcon oculta el icono." />
    </div>
  );
}

/** Con acción y con cierre. */
export function AlertActionExample() {
  const [visible, setVisible] = useState(true);

  return (
    <div className={stack}>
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
      ) : (
        <Button size="sm" variant="outline" onPress={() => setVisible(true)}>
          Mostrar de nuevo
        </Button>
      )}
    </div>
  );
}

/** Composición manual de las partes. */
export function AlertCompositionExample() {
  return (
    <div className="w-full max-w-lg">
      <Alert color="danger" variant="soft">
        <Alert.Title>No pudimos cobrar tu mensualidad</Alert.Title>
        <Alert.Description>
          Intentamos el cargo 3 veces. Revisa tu tarjeta para no perder el acceso.
        </Alert.Description>
      </Alert>
    </div>
  );
}
