import * as React from 'react';
import { cn } from './cn';

export interface PresetSegmentItemOptionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'onSelect'> {
  /** Estado de selección. */
  isSelected?: boolean;
  defaultSelected?: boolean;
  onSelect?: (selected: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Icono o ilustración a la izquierda. */
  icon?: React.ReactNode;
  /** Contenido a la derecha (precio, badge…). */
  endContent?: React.ReactNode;
  isDisabled?: boolean;
  /** Oculta la marca de selección de la esquina. */
  hideCheck?: boolean;
  /** Rol semántico: `radio` para excluyente, `checkbox` para múltiple. */
  role?: 'radio' | 'checkbox';
}

const CheckIcon = (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/**
 * Tarjeta-opción seleccionable, para elegir entre planes o presets.
 *
 * Es una alternativa a `Radio` cuando cada opción necesita título, descripción
 * y un precio: un radio con texto largo se lee mal y el área pulsable queda
 * limitada al círculo y su etiqueta.
 */
export const PresetSegmentItemOption = React.forwardRef<
  HTMLDivElement,
  PresetSegmentItemOptionProps
>(
  (
    {
      className,
      isSelected,
      defaultSelected = false,
      onSelect,
      title,
      description,
      icon,
      endContent,
      isDisabled = false,
      hideCheck = false,
      role = 'radio',
      ...props
    },
    ref,
  ) => {
    const isControlled = isSelected !== undefined;
    const [internal, setInternal] = React.useState(defaultSelected);
    const selected = isControlled ? isSelected : internal;

    const toggle = () => {
      if (isDisabled) return;
      const next = role === 'radio' ? true : !selected;
      if (!isControlled) setInternal(next);
      onSelect?.(next);
    };

    return (
      <div
        ref={ref}
        role={role}
        tabIndex={isDisabled ? -1 : 0}
        aria-checked={selected}
        aria-disabled={isDisabled || undefined}
        data-selected={selected || undefined}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        className={cn(
          'preset-segment-item-option relative flex items-start gap-3 rounded-2xl border p-4 transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          selected
            ? 'border-primary bg-[color-mix(in_srgb,var(--primary)_6%,var(--card))]'
            : 'border-border bg-card hover:border-[color-mix(in_srgb,var(--foreground)_18%,var(--border))]',
          isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
          className,
        )}
        {...props}
      >
        {icon ? (
          <span aria-hidden="true" className="flex shrink-0 items-center pt-0.5">
            {icon}
          </span>
        ) : null}

        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm font-medium text-foreground">{title}</span>
          {description ? (
            <span className="text-sm text-muted-foreground">{description}</span>
          ) : null}
        </span>

        {endContent ? (
          <span className="shrink-0 text-sm text-foreground">{endContent}</span>
        ) : null}

        {/* La marca va superpuesta en la esquina para no alterar el alto de la
            tarjeta al seleccionarla, que desplazaría las opciones vecinas. */}
        {!hideCheck && selected ? (
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-primary text-on-primary"
          >
            {CheckIcon}
          </span>
        ) : null}
      </div>
    );
  },
);
PresetSegmentItemOption.displayName = 'PresetSegmentItemOption';
