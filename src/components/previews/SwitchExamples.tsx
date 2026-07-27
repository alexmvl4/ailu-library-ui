import { useState } from 'react';
import { Switch } from '@ailu-ui/react';
import { Moon, Sun } from 'lucide-react';

const stack = 'flex flex-col items-start gap-4';

/** Uso básico. */
export function SwitchBasicExample() {
  return <Switch defaultSelected>Notificaciones push</Switch>;
}

/** Controlado desde el padre. */
export function SwitchControlledExample() {
  const [on, setOn] = useState(true);

  return (
    <div className={stack}>
      <Switch isSelected={on} onChange={setOn}>
        Recordatorios de clase
      </Switch>
      <p className="text-sm text-muted-foreground">
        Estado: {on ? 'activado' : 'desactivado'}
      </p>
    </div>
  );
}

/** Tamaños sm, md y lg. */
export function SwitchSizesExample() {
  return (
    <div className={stack}>
      <Switch size="sm" defaultSelected>Small</Switch>
      <Switch size="md" defaultSelected>Medium</Switch>
      <Switch size="lg" defaultSelected>Large</Switch>
    </div>
  );
}

/** Deshabilitado, activo e inactivo. */
export function SwitchDisabledExample() {
  return (
    <div className={stack}>
      <Switch isDisabled>Deshabilitado</Switch>
      <Switch isDisabled defaultSelected>Deshabilitado y activo</Switch>
    </div>
  );
}

/** Sólo lectura. */
export function SwitchReadOnlyExample() {
  return (
    <Switch isReadOnly defaultSelected description="Gestionado por tu administrador.">
      Facturación automática
    </Switch>
  );
}

/** Con texto de ayuda. */
export function SwitchDescriptionExample() {
  return (
    <Switch defaultSelected description="Te avisaremos ante cualquier cargo nuevo.">
      Alertas de pago
    </Switch>
  );
}

/** Icono dentro del pulgar. */
export function SwitchThumbIconExample() {
  const [on, setOn] = useState(false);

  return (
    <Switch
      size="lg"
      isSelected={on}
      onChange={setOn}
      thumbIcon={on ? <Moon className="size-3" /> : <Sun className="size-3" />}
    >
      Tema oscuro
    </Switch>
  );
}

/** children como función: estado del control. */
export function SwitchRenderPropsExample() {
  return (
    <Switch defaultSelected>
      {({ isSelected }) => (isSelected ? 'Encendido' : 'Apagado')}
    </Switch>
  );
}
