import { useState } from 'react';
import { Button, Checkbox } from '@ailu-ui/react';
import { Heart } from 'lucide-react';

const stack = 'flex flex-col items-start gap-3';

/** Uso básico. */
export function CheckboxBasicExample() {
  return <Checkbox>Recibir recordatorios de clase</Checkbox>;
}

/** Deshabilitado, marcado y sin marcar. */
export function CheckboxDisabledExample() {
  return (
    <div className={stack}>
      <Checkbox isDisabled>Opción deshabilitada</Checkbox>
      <Checkbox isDisabled defaultSelected>
        Deshabilitada y marcada
      </Checkbox>
    </div>
  );
}

/** Marcado por defecto (no controlado). */
export function CheckboxDefaultSelectedExample() {
  return <Checkbox defaultSelected>Aceptar términos y condiciones</Checkbox>;
}

/** Estado controlado desde el padre. */
export function CheckboxControlledExample() {
  const [isSelected, setSelected] = useState(true);

  return (
    <div className={stack}>
      <Checkbox isSelected={isSelected} onChange={setSelected}>
        Notificaciones por correo
      </Checkbox>
      <p className="text-sm text-muted-foreground">
        Estado: {isSelected ? 'activadas' : 'desactivadas'}
      </p>
      <Button size="sm" variant="outline" onPress={() => setSelected((v) => !v)}>
        Alternar desde fuera
      </Button>
    </div>
  );
}

/** Indeterminado: selección parcial de un grupo. */
export function CheckboxIndeterminateExample() {
  const [items, setItems] = useState([true, false, false]);
  const all = items.every(Boolean);
  const some = items.some(Boolean) && !all;

  return (
    <div className={stack}>
      <Checkbox
        isSelected={all}
        isIndeterminate={some}
        onChange={(next) => setItems(items.map(() => next))}
      >
        Todas las clases
      </Checkbox>
      <div className="ms-7 flex flex-col gap-3">
        {['Funcional', 'Spinning', 'Yoga'].map((name, i) => (
          <Checkbox
            key={name}
            isSelected={items[i]}
            onChange={(next) =>
              setItems(items.map((v, j) => (j === i ? next : v)))
            }
          >
            {name}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}

/** Etiqueta externa, con aria-label en el control. */
export function CheckboxExternalLabelExample() {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="cb-external" className="text-sm font-medium">
        Socio activo
      </label>
      <Checkbox id="cb-external" aria-label="Socio activo" />
    </div>
  );
}

/** Texto de ayuda bajo la etiqueta. */
export function CheckboxDescriptionExample() {
  return (
    <Checkbox
      defaultSelected
      description="Te avisaremos 30 minutos antes de cada clase reservada."
    >
      Recordatorios push
    </Checkbox>
  );
}

/** children como función: acceso al estado del campo. */
export function CheckboxRenderPropsExample() {
  return (
    <Checkbox defaultSelected>
      {({ isSelected }) => (isSelected ? 'Suscrito ✓' : 'Sin suscripción')}
    </Checkbox>
  );
}

/** Integración con formularios nativos. */
export function CheckboxFormExample() {
  const [sent, setSent] = useState<string | null>(null);

  return (
    <form
      className={stack}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setSent(data.get('terms') ? 'aceptado' : 'sin aceptar');
      }}
    >
      <Checkbox name="terms" value="yes" isRequired>
        Acepto el reglamento del gimnasio
      </Checkbox>
      <Button size="sm" type="submit">
        Enviar
      </Button>
      {sent ? (
        <p className="text-sm text-muted-foreground">Enviado: {sent}</p>
      ) : null}
    </form>
  );
}

/** Estado inválido con mensaje de error. */
export function CheckboxInvalidExample() {
  const [isSelected, setSelected] = useState(false);

  return (
    <Checkbox
      isSelected={isSelected}
      onChange={setSelected}
      isInvalid={!isSelected}
      errorMessage="Debes aceptar el reglamento para continuar."
    >
      Acepto el reglamento
    </Checkbox>
  );
}

/** Indicador personalizado. */
export function CheckboxCustomIndicatorExample() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator>
            <Heart className="size-2.5 fill-current" />
          </Checkbox.Indicator>
        </Checkbox.Control>
        Añadir a favoritos
      </Checkbox.Content>
    </Checkbox>
  );
}

/** Control completamente redondeado. */
export function CheckboxFullRoundedExample() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content>
        <Checkbox.Control className="rounded-full before:rounded-full">
          <Checkbox.Indicator />
        </Checkbox.Control>
        Control redondeado
      </Checkbox.Content>
    </Checkbox>
  );
}

/** Variantes primary y secondary. */
export function CheckboxVariantsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Checkbox defaultSelected>Primary (por defecto)</Checkbox>
      <div className="rounded-2xl bg-muted p-4">
        <Checkbox variant="secondary">Secondary sobre superficie</Checkbox>
      </div>
    </div>
  );
}

/** Render personalizado del campo y de la etiqueta. */
export function CheckboxCustomRenderExample() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Content className="rounded-xl border border-border bg-card p-3 shadow-soft">
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        {({ isSelected, isHovered }) => (
          <span>
            {isSelected ? 'Plan anual activo' : 'Activar plan anual'}
            {isHovered ? ' →' : ''}
          </span>
        )}
      </Checkbox.Content>
    </Checkbox>
  );
}
