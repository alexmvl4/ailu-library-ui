import * as React from 'react';
import { cn } from './cn';

export type InputGroupVariant = 'primary' | 'secondary';

interface GroupContextValue {
  variant: InputGroupVariant;
  isDisabled: boolean;
  isInvalid: boolean;
  hasPrefix: boolean;
  hasSuffix: boolean;
  hasTextArea: boolean;
}

const GroupContext = React.createContext<GroupContextValue>({
  variant: 'primary',
  isDisabled: false,
  isInvalid: false,
  hasPrefix: false,
  hasSuffix: false,
  hasTextArea: false,
});

/** Estado expuesto cuando `children`/`className` se pasan como función. */
export interface GroupRenderProps {
  isHovered: boolean;
  isFocusWithin: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
}

export interface InputGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'className'> {
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean;
  /** Estilo visual: `primary` con sombra, `secondary` plano para superficies. */
  variant?: InputGroupVariant;
  /** Marca el grupo como inválido. */
  isInvalid?: boolean;
  /** Deshabilita el grupo completo (se propaga a input y textarea). */
  isDisabled?: boolean;
  /** Rol de accesibilidad. */
  role?: 'group' | 'region' | 'presentation';
  children?: React.ReactNode | ((state: GroupRenderProps) => React.ReactNode);
  className?: string | ((state: GroupRenderProps) => string);
}

/**
 * Contenedor que agrupa un input con prefijos/sufijos (iconos, texto, botones)
 * dentro de un borde compartido, siguiendo la anatomía de HeroUI:
 * Prefix · Input/TextArea · Suffix.
 */
const InputGroupRoot = React.forwardRef<HTMLDivElement, InputGroupProps>(
  (
    {
      className,
      fullWidth = false,
      variant = 'primary',
      isInvalid = false,
      isDisabled = false,
      role = 'group',
      children,
      ...props
    },
    ref,
  ) => {
    const [isHovered, setHovered] = React.useState(false);
    const [isFocusWithin, setFocusWithin] = React.useState(false);

    // Detecta la composición para ajustar paddings y alineación vertical.
    const items = React.Children.toArray(
      typeof children === 'function' ? null : children,
    );
    const hasChild = (component: unknown) =>
      items.some(
        (child) => React.isValidElement(child) && child.type === component,
      );
    const hasPrefix = hasChild(InputGroupPrefix);
    const hasSuffix = hasChild(InputGroupSuffix);
    const hasTextArea = hasChild(InputGroupTextArea);

    const state: GroupRenderProps = {
      isHovered,
      isFocusWithin,
      isDisabled,
      isInvalid,
    };

    return (
      <GroupContext.Provider
        value={{
          variant,
          isDisabled,
          isInvalid,
          hasPrefix,
          hasSuffix,
          hasTextArea,
        }}
      >
        <div
          ref={ref}
          role={role}
          data-hovered={isHovered || undefined}
          data-focus-within={isFocusWithin || undefined}
          data-invalid={isInvalid || undefined}
          data-disabled={isDisabled || undefined}
          aria-disabled={isDisabled || undefined}
          onPointerEnter={(event) => {
            setHovered(true);
            props.onPointerEnter?.(event);
          }}
          onPointerLeave={(event) => {
            setHovered(false);
            props.onPointerLeave?.(event);
          }}
          onFocus={(event) => {
            setFocusWithin(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setFocusWithin(false);
            }
            props.onBlur?.(event);
          }}
          className={cn(
            'input-group relative isolate inline-flex min-h-10 items-center overflow-hidden rounded-xl border border-border text-sm text-foreground md:min-h-9',
            '[transition:background-color_150ms_cubic-bezier(0.4,0,0.2,1),border-color_150ms_cubic-bezier(0.4,0,0.2,1),box-shadow_150ms_ease-out] motion-reduce:transition-none',
            // Con textarea el grupo crece y alinea prefijo/sufijo arriba.
            hasTextArea && 'h-auto items-start',
            variant === 'secondary'
              ? 'input-group--secondary bg-secondary shadow-none hover:bg-muted data-[hovered=true]:bg-muted'
              : 'input-group--primary bg-card shadow-sm hover:border-[color-mix(in_srgb,var(--foreground)_18%,var(--border))] data-[hovered=true]:border-[color-mix(in_srgb,var(--foreground)_18%,var(--border))]',
            // El foco gana al hover.
            'focus-within:border-primary focus-within:ring-2 focus-within:ring-[color-mix(in_srgb,var(--primary)_35%,transparent)] focus-within:ring-offset-0',
            isInvalid &&
              'border-destructive focus-within:border-destructive focus-within:ring-[color-mix(in_srgb,var(--destructive)_35%,transparent)] data-[hovered=true]:border-destructive',
            isDisabled && 'pointer-events-none opacity-50',
            fullWidth && 'input-group--full-width flex w-full',
            typeof className === 'function' ? className(state) : className,
          )}
          {...props}
        >
          {typeof children === 'function' ? children(state) : children}
        </div>
      </GroupContext.Provider>
    );
  },
);
InputGroupRoot.displayName = 'InputGroup';

const fieldBase =
  'input-group__input min-w-0 flex-1 rounded-none border-0 bg-transparent px-3 text-base text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed sm:text-sm';

export interface InputGroupInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputGroupVariant;
}

/** Caret del stepper numérico (SVG inline, sin dependencias). */
const StepperChevron = ({ up }: { up: boolean }) => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={up ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} />
  </svg>
);

const InputGroupInput = React.forwardRef<HTMLInputElement, InputGroupInputProps>(
  ({ className, type = 'text', variant: _variant, disabled, ...props }, ref) => {
    const { isDisabled, isInvalid, hasPrefix, hasSuffix } =
      React.useContext(GroupContext);
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    const isNumber = type === 'number';
    const resolvedDisabled = disabled ?? isDisabled;

    const input = (
      <input
        ref={innerRef}
        type={type}
        data-slot="input-group-input"
        disabled={resolvedDisabled}
        aria-invalid={isInvalid || undefined}
        className={cn(
          fieldBase,
          'h-10 py-2 md:h-9',
          hasPrefix && 'pl-0',
          // Oculta las flechas nativas: el UA solo permite `appearance: none`,
          // así que el stepper se dibuja aparte con los tokens del tema.
          isNumber &&
            'pr-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
          hasSuffix && 'pr-0',
          className,
        )}
        {...props}
      />
    );

    if (!isNumber) return input;

    /**
     * `stepUp`/`stepDown` mutan el value sin emitir eventos; el `input`
     * sintético despierta el value tracker de React para que corra `onChange`.
     */
    const step = (direction: 1 | -1) => {
      const el = innerRef.current;
      if (!el || el.disabled || el.readOnly) return;
      if (direction === 1) el.stepUp();
      else el.stepDown();
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.focus();
    };

    const stepperButton = (direction: 1 | -1) => (
      <button
        type="button"
        tabIndex={-1}
        disabled={resolvedDisabled}
        aria-label={direction === 1 ? 'Incrementar' : 'Decrementar'}
        onClick={() => step(direction)}
        className={cn(
          'flex flex-1 items-center justify-center px-1.5 text-muted-foreground',
          'transition-colors hover:bg-muted hover:text-foreground active:bg-muted',
          'focus-visible:outline-none disabled:pointer-events-none',
          direction === 1 ? 'rounded-t-md' : 'rounded-b-md',
        )}
      >
        <StepperChevron up={direction === 1} />
      </button>
    );

    return (
      <div className="input-group__field flex min-w-0 flex-1 items-center">
        {input}
        <div
          data-slot="input-group-stepper"
          aria-hidden="true"
          className={cn(
            'input-group__stepper mr-1.5 ml-1 flex h-7 w-5 shrink-0 flex-col overflow-hidden',
            'rounded-md border border-border divide-y divide-border',
            'opacity-0 transition-opacity duration-150 motion-reduce:transition-none',
            // Solo aparece cuando el grupo está en uso, para no ensuciar el reposo.
            '[.input-group:hover_&]:opacity-100 [.input-group:focus-within_&]:opacity-100',
          )}
        >
          {stepperButton(1)}
          {stepperButton(-1)}
        </div>
      </div>
    );
  },
);
InputGroupInput.displayName = 'InputGroup.Input';

export interface InputGroupTextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: InputGroupVariant;
}

const InputGroupTextArea = React.forwardRef<
  HTMLTextAreaElement,
  InputGroupTextAreaProps
>(({ className, rows = 3, variant: _variant, disabled, ...props }, ref) => {
  const { isDisabled, isInvalid, hasPrefix, hasSuffix } =
    React.useContext(GroupContext);
  return (
    <textarea
      ref={ref}
      rows={rows}
      data-slot="input-group-textarea"
      disabled={disabled ?? isDisabled}
      aria-invalid={isInvalid || undefined}
      className={cn(
        fieldBase,
        'min-h-[38px] resize-y py-2',
        hasPrefix && 'pl-0',
        hasSuffix && 'pr-0',
        className,
      )}
      {...props}
    />
  );
});
InputGroupTextArea.displayName = 'InputGroup.TextArea';

export interface InputGroupAffixProps
  extends React.HTMLAttributes<HTMLDivElement> {}

const affixBase =
  'flex shrink-0 cursor-text select-none items-center justify-center gap-1.5 self-stretch bg-transparent px-3 text-sm text-muted-foreground ' +
  '[transition:background-color_150ms_cubic-bezier(0.4,0,0.2,1),border-color_150ms_cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none';

/** Elementos del prefijo/sufijo que gestionan su propio clic. */
const interactiveSelector =
  'button, a[href], input, textarea, select, label, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

/**
 * Al pulsar un adorno no interactivo (icono, texto, unidad) el foco pasa al
 * campo del grupo, como si se hubiera pulsado el propio input.
 */
function useAffixMouseDown(
  onMouseDown?: React.MouseEventHandler<HTMLDivElement>,
) {
  return (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseDown?.(event);
    if (event.defaultPrevented || event.button !== 0) return;
    if ((event.target as HTMLElement).closest(interactiveSelector)) return;

    const field = event.currentTarget.parentElement?.querySelector<
      HTMLInputElement | HTMLTextAreaElement
    >('[data-slot="input-group-input"], [data-slot="input-group-textarea"]');
    if (!field || field.disabled) return;

    // Evita que el mousedown robe el foco o inicie una selección de texto.
    event.preventDefault();
    field.focus();
    try {
      // Coloca el cursor al final; type="number"/"email" no admiten selección.
      const end = field.value.length;
      field.setSelectionRange(end, end);
    } catch {}
  };
}

const InputGroupPrefix = React.forwardRef<HTMLDivElement, InputGroupAffixProps>(
  ({ className, onMouseDown, ...props }, ref) => {
    const { hasTextArea } = React.useContext(GroupContext);
    const handleMouseDown = useAffixMouseDown(onMouseDown);
    return (
      <div
        ref={ref}
        data-slot="input-group-prefix"
        onMouseDown={handleMouseDown}
        className={cn(
          'input-group__prefix',
          affixBase,
          hasTextArea && 'items-start pt-2',
          className,
        )}
        {...props}
      />
    );
  },
);
InputGroupPrefix.displayName = 'InputGroup.Prefix';

const InputGroupSuffix = React.forwardRef<HTMLDivElement, InputGroupAffixProps>(
  ({ className, onMouseDown, ...props }, ref) => {
    const { hasTextArea } = React.useContext(GroupContext);
    const handleMouseDown = useAffixMouseDown(onMouseDown);
    return (
      <div
        ref={ref}
        data-slot="input-group-suffix"
        onMouseDown={handleMouseDown}
        className={cn(
          'input-group__suffix',
          affixBase,
          hasTextArea && 'items-start pt-2',
          className,
        )}
        {...props}
      />
    );
  },
);
InputGroupSuffix.displayName = 'InputGroup.Suffix';

type InputGroupComponent = typeof InputGroupRoot & {
  Root: typeof InputGroupRoot;
  Input: typeof InputGroupInput;
  TextArea: typeof InputGroupTextArea;
  Prefix: typeof InputGroupPrefix;
  Suffix: typeof InputGroupSuffix;
};

export const InputGroup = Object.assign(InputGroupRoot, {
  Root: InputGroupRoot,
  Input: InputGroupInput,
  TextArea: InputGroupTextArea,
  Prefix: InputGroupPrefix,
  Suffix: InputGroupSuffix,
}) as InputGroupComponent;

export {
  InputGroupInput,
  InputGroupTextArea,
  InputGroupPrefix,
  InputGroupSuffix,
};
