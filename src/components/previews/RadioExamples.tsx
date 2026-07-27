import { useState } from 'react';
import { Button, Radio, RadioGroup } from '@ailu-ui/react';
import { Check, CreditCard, Truck, Wallet } from 'lucide-react';

/** Uso básico. */
export function RadioBasicExample() {
  return (
    <RadioGroup label="Vertical favorita" defaultValue="boxeo">
      <Radio value="boxeo">Boxeo</Radio>
      <Radio value="crossfit">CrossFit</Radio>
      <Radio value="yoga">Yoga</Radio>
    </RadioGroup>
  );
}

/** Indicador personalizado dentro del control. */
export function RadioCustomIndicatorExample() {
  return (
    <RadioGroup label="Plan" defaultValue="premium">
      {['basico', 'premium', 'business'].map((plan) => (
        <Radio key={plan} value={plan}>
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator>
                <Check className="size-3" />
              </Radio.Indicator>
            </Radio.Control>
            <span className="capitalize">{plan}</span>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}

/** Orientación horizontal. */
export function RadioHorizontalExample() {
  return (
    <RadioGroup
      label="Horario preferido"
      orientation="horizontal"
      defaultValue="manana"
    >
      <Radio value="manana">Mañana</Radio>
      <Radio value="tarde">Tarde</Radio>
      <Radio value="noche">Noche</Radio>
    </RadioGroup>
  );
}

/** Valor controlado desde el padre. */
export function RadioControlledExample() {
  const [value, setValue] = useState('mensual');

  return (
    <div className="flex flex-col items-start gap-3">
      <RadioGroup label="Periodicidad" value={value} onChange={setValue}>
        <Radio value="mensual">Mensual</Radio>
        <Radio value="trimestral">Trimestral</Radio>
        <Radio value="anual">Anual</Radio>
      </RadioGroup>
      <p className="text-sm text-muted-foreground">Seleccionado: {value}</p>
      <Button size="sm" variant="outline" onPress={() => setValue('anual')}>
        Elegir anual
      </Button>
    </div>
  );
}

/** No controlado: defaultValue + onChange sólo para reaccionar. */
export function RadioUncontrolledExample() {
  const [last, setLast] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-start gap-3">
      <RadioGroup label="Sucursal" defaultValue="centro" onChange={setLast}>
        <Radio value="centro">Centro</Radio>
        <Radio value="norte">Norte</Radio>
        <Radio value="sur">Sur</Radio>
      </RadioGroup>
      <p className="text-sm text-muted-foreground">
        Último cambio: {last ?? '—'}
      </p>
    </div>
  );
}

/** Validación a nivel de grupo. */
export function RadioValidationExample() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <RadioGroup
      label="Método de pago"
      isRequired
      value={value}
      onChange={setValue}
      isInvalid={!value}
      errorMessage="Selecciona un método de pago para continuar."
    >
      <Radio value="tarjeta">Tarjeta</Radio>
      <Radio value="efectivo">Efectivo</Radio>
      <Radio value="transferencia">Transferencia</Radio>
    </RadioGroup>
  );
}

/** Grupo y opción deshabilitados. */
export function RadioDisabledExample() {
  return (
    <div className="flex flex-col gap-6">
      <RadioGroup label="Opción deshabilitada" defaultValue="a">
        <Radio value="a">Disponible</Radio>
        <Radio value="b" isDisabled>
          Agotada
        </Radio>
      </RadioGroup>
      <RadioGroup label="Grupo deshabilitado" defaultValue="x" isDisabled>
        <Radio value="x">Plan actual</Radio>
        <Radio value="y">Otro plan</Radio>
      </RadioGroup>
    </div>
  );
}

/** Con descripción por opción. */
export function RadioDescriptionExample() {
  return (
    <RadioGroup
      label="Tipo de membresía"
      description="Puedes cambiarla en cualquier momento."
      defaultValue="full"
    >
      <Radio value="full" description="Acceso a todas las sedes y clases.">
        Full
      </Radio>
      <Radio value="basica" description="Sólo sede principal, horario matutino.">
        Básica
      </Radio>
    </RadioGroup>
  );
}

/** Variantes primary y secondary. */
export function RadioVariantsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <RadioGroup label="Primary" defaultValue="a">
        <Radio value="a">Opción A</Radio>
        <Radio value="b">Opción B</Radio>
      </RadioGroup>
      <div className="rounded-2xl bg-muted p-4">
        <RadioGroup label="Secondary" variant="secondary" defaultValue="a">
          <Radio value="a">Opción A</Radio>
          <Radio value="b">Opción B</Radio>
        </RadioGroup>
      </div>
    </div>
  );
}

/** Tarjetas seleccionables con className en el Radio. */
export function RadioCardsExample() {
  const options = [
    { value: 'express', label: 'Envío exprés', icon: Truck, hint: '24 horas' },
    { value: 'tarjeta', label: 'Tarjeta', icon: CreditCard, hint: 'Visa •••• 42' },
    { value: 'saldo', label: 'Saldo', icon: Wallet, hint: '$1,240 MXN' },
  ];

  return (
    <RadioGroup
      label="Entrega y pago"
      defaultValue="tarjeta"
      className="w-full max-w-sm"
    >
      {options.map(({ value, label, icon: Icon, hint }) => (
        <Radio
          key={value}
          value={value}
          className="w-full rounded-xl border border-border bg-card p-3 shadow-soft transition-colors data-[selected=true]:border-primary data-[selected=true]:bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))]"
        >
          <Radio.Content className="w-full">
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            <Icon className="size-4 text-muted-foreground" />
            <span className="flex flex-col">
              {label}
              <span className="text-xs font-normal text-muted-foreground">
                {hint}
              </span>
            </span>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}

/** children como función: acceso al estado de cada opción. */
export function RadioCustomRenderExample() {
  return (
    <RadioGroup label="Nivel" defaultValue="intermedio">
      {['principiante', 'intermedio', 'avanzado'].map((level) => (
        <Radio key={level} value={level}>
          {({ isSelected }) => (
            <span className={isSelected ? 'text-primary' : undefined}>
              {level}
              {isSelected ? ' · actual' : ''}
            </span>
          )}
        </Radio>
      ))}
    </RadioGroup>
  );
}
