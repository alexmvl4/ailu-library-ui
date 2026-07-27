import { useState } from 'react';
import { Chip } from '@ailu-ui/react';
import { Check, Clock, Sparkles, TriangleAlert, X } from 'lucide-react';

const row = 'flex flex-wrap items-center justify-center gap-2';

/** Uso básico. */
export function ChipBasicExample() {
  return <Chip>Etiqueta</Chip>;
}

/** Colores semánticos. */
export function ChipColorsExample() {
  return (
    <div className={row}>
      <Chip color="default">Default</Chip>
      <Chip color="accent">Accent</Chip>
      <Chip color="success">Success</Chip>
      <Chip color="warning">Warning</Chip>
      <Chip color="danger">Danger</Chip>
    </div>
  );
}

/** Variantes primary, secondary, tertiary y soft. */
export function ChipVariantsExample() {
  return (
    <div className="flex flex-col gap-3">
      {(['primary', 'secondary', 'tertiary', 'soft'] as const).map((variant) => (
        <div key={variant} className={row}>
          {(['default', 'accent', 'success', 'warning', 'danger'] as const).map(
            (color) => (
              <Chip key={color} variant={variant} color={color}>
                {variant}
              </Chip>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

/** Tamaños sm, md y lg. */
export function ChipSizesExample() {
  return (
    <div className={row}>
      <Chip size="sm" variant="soft" color="accent">
        Small
      </Chip>
      <Chip size="md" variant="soft" color="accent">
        Medium
      </Chip>
      <Chip size="lg" variant="soft" color="accent">
        Large
      </Chip>
    </div>
  );
}

/** Con iconos al inicio o al final. */
export function ChipIconsExample() {
  return (
    <div className={row}>
      <Chip variant="soft" color="accent" startContent={<Sparkles />}>
        Novedad
      </Chip>
      <Chip variant="soft" color="success" startContent={<Check />}>
        Completado
      </Chip>
      <Chip variant="soft" color="warning" startContent={<Clock />}>
        Pendiente
      </Chip>
      <Chip variant="soft" color="danger" startContent={<TriangleAlert />}>
        Fallido
      </Chip>
      <Chip variant="secondary" endContent={<X className="size-3" />}>
        Con sufijo
      </Chip>
    </div>
  );
}

/** Estados con punto de color. */
export function ChipStatusesExample() {
  const statuses = [
    { label: 'Activo', color: 'success' as const },
    { label: 'Pendiente', color: 'warning' as const },
    { label: 'Inactivo', color: 'default' as const },
    { label: 'Bloqueado', color: 'danger' as const },
  ];

  return (
    <div className={row}>
      {statuses.map((status) => (
        <Chip
          key={status.label}
          variant="soft"
          color={status.color}
          startContent={
            <span className="size-1.5 rounded-full bg-current opacity-70" />
          }
        >
          {status.label}
        </Chip>
      ))}
    </div>
  );
}

/** Chips que se pueden quitar. */
export function ChipClosableExample() {
  const [tags, setTags] = useState(['Boxeo', 'CrossFit', 'Yoga', 'Spinning']);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={row}>
        {tags.map((tag) => (
          <Chip
            key={tag}
            variant="soft"
            color="accent"
            onClose={() => setTags(tags.filter((t) => t !== tag))}
          >
            {tag}
          </Chip>
        ))}
        {tags.length === 0 ? (
          <span className="text-sm text-muted-foreground">Sin etiquetas</span>
        ) : null}
      </div>
      {tags.length < 4 ? (
        <button
          type="button"
          className="text-xs text-primary underline"
          onClick={() => setTags(['Boxeo', 'CrossFit', 'Yoga', 'Spinning'])}
        >
          Restaurar
        </button>
      ) : null}
    </div>
  );
}

/** Chips pulsables, como filtros. */
export function ChipPressableExample() {
  const options = ['Todos', 'Mañana', 'Tarde', 'Noche'];
  const [active, setActive] = useState('Todos');

  return (
    <div className={row}>
      {options.map((option) => (
        <Chip
          key={option}
          isPressable
          size="lg"
          variant={active === option ? 'primary' : 'secondary'}
          color={active === option ? 'accent' : 'default'}
          onPress={() => setActive(option)}
        >
          {option}
        </Chip>
      ))}
    </div>
  );
}

/** Deshabilitado. */
export function ChipDisabledExample() {
  return (
    <div className={row}>
      <Chip isDisabled variant="soft" color="accent">
        No disponible
      </Chip>
      <Chip isDisabled isPressable variant="primary" color="accent">
        Pulsable deshabilitado
      </Chip>
    </div>
  );
}
