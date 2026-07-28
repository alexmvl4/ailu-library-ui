import * as React from 'react';
import { cn } from './cn';

/** Hora en formato 24h `HH:mm` (o `HH:mm:ss` si `withSeconds`). */
export type TimeValue = string;

export type HourCycle = 12 | 24;

export interface TimeInputProps {
  /** Valor controlado (`HH:mm`). */
  value?: TimeValue | null;
  /** Valor inicial en modo no controlado. */
  defaultValue?: TimeValue | null;
  /** Se dispara al cambiar cualquier segmento. */
  onValueChange?: (value: TimeValue | null) => void;
  /** Ciclo horario de la presentación. El valor emitido siempre es 24h. */
  hourCycle?: HourCycle;
  /** Añade el segmento de segundos. */
  withSeconds?: boolean;
  /** Hora mínima seleccionable (`HH:mm`). */
  minValue?: TimeValue;
  /** Hora máxima seleccionable (`HH:mm`). */
  maxValue?: TimeValue;
  isDisabled?: boolean;
  /** @deprecated Usa `isDisabled`. Se mantiene por retrocompatibilidad. */
  disabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  /** Etiqueta visible encima del campo. */
  label?: string;
  /** Texto de ayuda bajo el campo. */
  description?: string;
  /** Mensaje mostrado cuando `isInvalid`. */
  errorMessage?: string;
  /** Nombre para el envío del formulario (input hidden). */
  name?: string;
  className?: string;
  'aria-label'?: string;
}

type SegmentName = 'hour' | 'minute' | 'second';

const limits: Record<SegmentName, number> = { hour: 23, minute: 59, second: 59 };

const pad = (n: number) => String(n).padStart(2, '0');

/** Descompone `HH:mm[:ss]`; devuelve null en cada segmento aún vacío. */
function parse(value: TimeValue | null | undefined) {
  if (!value) return { hour: null, minute: null, second: null };
  const [h, m, s] = value.split(':');
  const num = (v?: string) => {
    const n = Number(v);
    return v !== undefined && v !== '' && Number.isFinite(n) ? n : null;
  };
  return { hour: num(h), minute: num(m), second: num(s) };
}

const toMinutes = (v: TimeValue) => {
  const { hour, minute } = parse(v);
  return (hour ?? 0) * 60 + (minute ?? 0);
};

/**
 * Campo de hora con segmentos editables (hora, minuto y opcionalmente
 * segundos), en la línea del TimeField de HeroUI.
 *
 * Usa strings `HH:mm` en vez de los tipos de `@internationalized/date`: es la
 * misma convención que ya sigue el DatePicker de esta librería y evita sumar
 * una dependencia solo por el tipado del valor.
 */
export function TimeInput({
  value,
  defaultValue,
  onValueChange,
  hourCycle = 24,
  withSeconds = false,
  minValue,
  maxValue,
  isDisabled,
  disabled: disabledProp,
  isInvalid,
  isRequired,
  label,
  description,
  errorMessage,
  name,
  className,
  ...props
}: TimeInputProps) {
  // `disabled` queda como alias retrocompatible; `isDisabled` es la prop
  // canónica de la librería.
  const disabled = isDisabled ?? disabledProp;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<TimeValue | null>(
    defaultValue ?? null,
  );
  const current = isControlled ? (value ?? null) : internal;
  const parts = parse(current);
  const baseId = React.useId();
  const descId = `${baseId}-desc`;

  const segments: SegmentName[] = withSeconds
    ? ['hour', 'minute', 'second']
    : ['hour', 'minute'];

  const emit = (next: Partial<Record<SegmentName, number | null>>) => {
    const merged = { ...parts, ...next };
    // Sin hora ni minuto no hay valor representable: se emite null en vez de
    // una cadena a medias como "07:--".
    if (merged.hour === null || merged.minute === null) {
      if (!isControlled) setInternal(null);
      onValueChange?.(null);
      return;
    }
    let out = `${pad(merged.hour)}:${pad(merged.minute)}`;
    if (withSeconds) out += `:${pad(merged.second ?? 0)}`;
    if (minValue && toMinutes(out) < toMinutes(minValue)) return;
    if (maxValue && toMinutes(out) > toMinutes(maxValue)) return;
    if (!isControlled) setInternal(out);
    onValueChange?.(out);
  };

  const step = (segment: SegmentName, delta: number) => {
    if (disabled) return;
    const max = limits[segment];
    const currentValue = parts[segment];
    const next =
      currentValue === null
        ? delta > 0
          ? 0
          : max
        : (currentValue + delta + max + 1) % (max + 1);
    emit({ [segment]: next });
  };

  /** Buffer por segmento: permite teclear "1" y luego "5" para llegar a 15. */
  const typed = React.useRef<{ segment: SegmentName | null; text: string }>({
    segment: null,
    text: '',
  });

  const onKeyDown = (segment: SegmentName) => (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      step(segment, e.key === 'ArrowUp' ? 1 : -1);
      return;
    }
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      typed.current = { segment: null, text: '' };
      emit({ [segment]: null });
      return;
    }
    if (!/^\d$/.test(e.key)) return;
    e.preventDefault();
    const buffer =
      typed.current.segment === segment ? typed.current.text + e.key : e.key;
    const candidate = Number(buffer);
    if (candidate > limits[segment]) {
      typed.current = { segment, text: e.key };
      emit({ [segment]: Number(e.key) });
      return;
    }
    typed.current = { segment, text: buffer.length >= 2 ? '' : buffer };
    emit({ [segment]: candidate });
  };

  /** En ciclo de 12h la hora se muestra 1–12; el valor sigue siendo 24h. */
  const display = (segment: SegmentName) => {
    const v = parts[segment];
    if (v === null) return segment === 'hour' ? 'hh' : segment === 'minute' ? 'mm' : 'ss';
    if (segment === 'hour' && hourCycle === 12) {
      const h = v % 12;
      return pad(h === 0 ? 12 : h);
    }
    return pad(v);
  };

  const meridiem = parts.hour === null ? null : parts.hour < 12 ? 'AM' : 'PM';

  const toggleMeridiem = () => {
    if (disabled || parts.hour === null) return;
    emit({ hour: (parts.hour + 12) % 24 });
  };

  return (
    <div className={cn('time-input flex w-full flex-col gap-1', className)}>
      {label ? (
        <span className="text-sm font-medium text-foreground">
          {label}
          {isRequired ? <span className="ml-0.5 text-destructive">*</span> : null}
        </span>
      ) : null}

      <div
        role="group"
        aria-label={props['aria-label'] ?? label ?? 'Hora'}
        aria-describedby={description || (isInvalid && errorMessage) ? descId : undefined}
        aria-disabled={disabled || undefined}
        data-invalid={isInvalid || undefined}
        className={cn(
          'time-input__group flex h-10 w-full items-center gap-0.5 rounded-2xl border bg-card px-3 text-sm text-foreground',
          'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background',
          isInvalid ? 'border-destructive' : 'border-border',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        {segments.map((segment, i) => (
          <React.Fragment key={segment}>
            {i > 0 ? (
              <span aria-hidden="true" className="text-muted-foreground">
                :
              </span>
            ) : null}
            <span
              role="spinbutton"
              tabIndex={disabled ? -1 : 0}
              aria-label={
                segment === 'hour' ? 'Hora' : segment === 'minute' ? 'Minutos' : 'Segundos'
              }
              aria-valuemin={0}
              aria-valuemax={limits[segment]}
              aria-valuenow={parts[segment] ?? undefined}
              aria-valuetext={parts[segment] === null ? 'Vacío' : display(segment)}
              onKeyDown={onKeyDown(segment)}
              className={cn(
                'time-input__segment rounded px-1 tabular-nums outline-none',
                'focus:bg-primary focus:text-on-primary',
                parts[segment] === null && 'text-muted-foreground',
              )}
            >
              {display(segment)}
            </span>
          </React.Fragment>
        ))}

        {hourCycle === 12 ? (
          <button
            type="button"
            disabled={disabled}
            onClick={toggleMeridiem}
            aria-label="Cambiar entre AM y PM"
            className="ml-1 rounded px-1 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            {meridiem ?? '--'}
          </button>
        ) : null}
      </div>

      {name ? <input type="hidden" name={name} value={current ?? ''} /> : null}

      {description && !(isInvalid && errorMessage) ? (
        <p id={descId} className="text-xs text-muted-foreground">
          {description}
        </p>
      ) : null}
      {isInvalid && errorMessage ? (
        <p id={descId} className="text-xs text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
