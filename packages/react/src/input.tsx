import * as React from 'react';
import { cn } from './cn';

/** Dominios sugeridos por defecto para campos de correo. */
const DEFAULT_EMAIL_DOMAINS = [
  'gmail.com',
  'hotmail.com',
  'outlook.com',
  'yahoo.com',
  'icloud.com',
  'live.com',
];

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Título mostrado encima del campo. */
  label?: string;
  /** Texto de ayuda mostrado debajo del campo. */
  description?: React.ReactNode;
  /** Mensaje de error; se muestra cuando `isInvalid` es true. */
  errorMessage?: React.ReactNode;
  /** Marca el campo como inválido (estilo de error + aria-invalid). */
  isInvalid?: boolean;
  /** Marca el campo como requerido (añade asterisco y `required`). */
  isRequired?: boolean;
  /** Alias de `readOnly`. */
  isReadOnly?: boolean;
  /** Alias de `disabled`. */
  isDisabled?: boolean;
  /** Muestra un botón para limpiar el valor. */
  isClearable?: boolean;
  /** Se llama al pulsar el botón de limpiar. */
  onClear?: () => void;
  /** Contenido al inicio del campo (icono, prefijo…). */
  startContent?: React.ReactNode;
  /** Contenido al final del campo (icono, sufijo…). */
  endContent?: React.ReactNode;
  /** Callback simplificado que recibe sólo el valor. */
  onValueChange?: (value: string) => void;
  /** Clases extra para el contenedor raíz (label + input). */
  wrapperClassName?: string;
  /**
   * Sugerencias de dominio al escribir `@` en campos de correo.
   * Por defecto activo cuando `type="email"`.
   */
  emailSuggestions?: boolean;
  /** Lista de dominios a sugerir. */
  emailDomains?: string[];
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      description,
      errorMessage,
      isInvalid,
      isRequired,
      isReadOnly,
      isDisabled,
      isClearable,
      onClear,
      startContent,
      endContent,
      onValueChange,
      type = 'text',
      id,
      value,
      defaultValue,
      onChange,
      required,
      readOnly,
      disabled,
      emailSuggestions,
      emailDomains = DEFAULT_EMAIL_DOMAINS,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    const descId = React.useId();
    const isRequiredField = isRequired ?? required;
    const isReadOnlyField = isReadOnly ?? readOnly;
    const isDisabledField = isDisabled ?? disabled;

    const innerRef = React.useRef<HTMLInputElement | null>(null);
    // Combina el ref reenviado con el ref interno.
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
      },
      [ref],
    );

    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(
      (defaultValue as string) ?? '',
    );
    const current = isControlled ? (value as string) : internal;

    const [open, setOpen] = React.useState(false);
    // `mounted` mantiene la lista en el DOM durante la animación de salida.
    const [mounted, setMounted] = React.useState(false);
    const [active, setActive] = React.useState(-1);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const listRef = React.useRef<HTMLUListElement>(null);
    const listId = React.useId();

    const suggestEnabled = emailSuggestions ?? type === 'email';

    // Calcula las sugerencias: local + "@" + dominio que coincida con lo escrito.
    const suggestions = React.useMemo(() => {
      if (!suggestEnabled) return [];
      const at = current.indexOf('@');
      if (at <= 0) return [];
      const local = current.slice(0, at);
      const domainFragment = current.slice(at + 1).toLowerCase();
      // Si ya escribió un dominio completo y válido, no sugerimos.
      if (emailDomains.includes(domainFragment)) return [];
      return emailDomains
        .filter((d) => d.startsWith(domainFragment))
        .map((d) => `${local}@${d}`);
    }, [suggestEnabled, current, emailDomains]);

    // Está abierto sólo si el usuario lo abrió y hay sugerencias que mostrar.
    const isOpen = open && suggestions.length > 0;

    React.useEffect(() => {
      if (!open) return;
      const onClick = (e: MouseEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener('mousedown', onClick);
      return () => document.removeEventListener('mousedown', onClick);
    }, [open]);

    // Reinicia el resaltado cuando cambian las sugerencias o se cierra.
    React.useEffect(() => {
      if (!isOpen) setActive(-1);
    }, [isOpen, suggestions.length]);

    React.useEffect(() => {
      if (isOpen) setMounted(true);
    }, [isOpen]);

    /**
     * Animación "blend" (misma técnica FLIP que el Select): la lista morfea
     * desde/hacia el borde inferior del input con transform + opacity.
     */
    React.useLayoutEffect(() => {
      const list = listRef.current;
      const trigger = innerRef.current;
      if (!mounted || !list || !trigger) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const t = trigger.getBoundingClientRect();
      const p = list.getBoundingClientRect();
      const sx = t.width / Math.max(p.width, 1);

      const frames: Keyframe[] = [
        { transform: `scale(${sx}, 0.02)`, opacity: 0 },
        { transform: 'scale(1, 1)', opacity: 1 },
      ];
      const options: KeyframeAnimationOptions = {
        duration: prefersReduced ? 0 : 260,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'both',
      };

      list.style.transformOrigin = 'top center';

      if (isOpen) {
        list.animate(frames, options);
      } else {
        const anim = list.animate([...frames].reverse(), options);
        anim.onfinish = () => setMounted(false);
        anim.oncancel = () => setMounted(false);
      }
    }, [isOpen, mounted]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!suggestEnabled) return;
      if (e.key === 'ArrowDown') {
        if (!isOpen && suggestions.length > 0) {
          setOpen(true);
          e.preventDefault();
          return;
        }
        if (isOpen) {
          e.preventDefault();
          setActive((a) => Math.min(a + 1, suggestions.length - 1));
        }
      } else if (e.key === 'ArrowUp') {
        if (isOpen) {
          e.preventDefault();
          setActive((a) => Math.max(a - 1, 0));
        }
      } else if (e.key === 'Enter') {
        if (isOpen && active >= 0 && suggestions[active]) {
          e.preventDefault();
          pick(suggestions[active]);
        }
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const emit = (next: string) => {
      const node = innerRef.current;
      if (!node) return;
      // Actualiza el valor nativo y dispara un evento input real: React lo
      // captura y ejecuta handleChange (que actualiza estado / llama onChange).
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value',
      )?.set;
      setter?.call(node, next);
      node.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternal(e.target.value);
      onChange?.(e);
      onValueChange?.(e.target.value);
      if (suggestEnabled) setOpen(true);
    };

    const pick = (s: string) => {
      emit(s);
      setOpen(false);
      innerRef.current?.focus();
    };

    const clear = () => {
      emit('');
      onClear?.();
      setOpen(false);
      innerRef.current?.focus();
    };

    const showClear = isClearable && !isDisabledField && !isReadOnlyField && current.length > 0;

    const isNumber = type === 'number';
    const showStepper = isNumber && !isDisabledField && !isReadOnlyField;

    /**
     * `stepUp`/`stepDown` aplican min/max/step nativos pero mutan el value sin
     * emitir eventos. Se restaura el valor previo para que el value tracker de
     * React detecte el cambio y `emit` dispare `onChange`/`onValueChange`.
     */
    const step = (direction: 1 | -1) => {
      const node = innerRef.current;
      if (!node || node.disabled || node.readOnly) return;
      const before = node.value;
      try {
        if (direction === 1) node.stepUp();
        else node.stepDown();
      } catch {
        return; // value fuera de rango o no numérico
      }
      const next = node.value;
      node.value = before;
      emit(next);
      node.focus();
    };

    return (
      <div className={cn('flex w-full flex-col gap-1', wrapperClassName)}>
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
            {isRequiredField ? <span className="ml-0.5 text-destructive">*</span> : null}
          </label>
        ) : null}

        <div ref={rootRef} data-input-root className="relative">
          {startContent ? (
            <span className="pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 items-center text-muted-foreground">
              {startContent}
            </span>
          ) : null}

          <input
            ref={setRefs}
            id={inputId}
            type={type}
            value={isControlled ? value : internal}
            onChange={handleChange}
            onFocus={() => suggestEnabled && suggestions.length > 0 && setOpen(true)}
            onKeyDown={handleKeyDown}
            required={isRequiredField}
            readOnly={isReadOnlyField}
            disabled={isDisabledField}
            aria-invalid={isInvalid || undefined}
            aria-describedby={description || (isInvalid && errorMessage) ? descId : undefined}
            role={suggestEnabled ? 'combobox' : undefined}
            aria-expanded={suggestEnabled ? isOpen : undefined}
            aria-autocomplete={suggestEnabled ? 'list' : undefined}
            aria-controls={isOpen ? listId : undefined}
            aria-activedescendant={
              isOpen && active >= 0 ? `${listId}-opt-${active}` : undefined
            }
            className={cn(
              // Mismo estilo que el Select: superficie de card y bordes redondeados.
              'flex h-10 w-full rounded-2xl border bg-card px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50',
              isInvalid ? 'border-destructive' : 'border-border',
              startContent && 'pl-9',
              (endContent || showClear) && 'pr-9',
              // Oculta las flechas nativas: el UA solo permite `appearance: none`
              // sobre ellas, así que el stepper se dibuja con los tokens del tema.
              isNumber &&
                '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
              showStepper && (endContent || showClear ? 'pr-16' : 'pr-9'),
              className,
            )}
            {...props}
          />

          {showStepper ? (
            <div
              data-slot="input-stepper"
              aria-hidden="true"
              className={cn(
                'absolute top-1/2 flex h-7 w-5 -translate-y-1/2 flex-col overflow-hidden',
                'rounded-md border border-border divide-y divide-border',
                'opacity-0 transition-opacity duration-150 motion-reduce:transition-none',
                // Solo aparece con el campo en uso, para no ensuciar el reposo.
                '[[data-input-root]:hover>&]:opacity-100 [[data-input-root]:focus-within>&]:opacity-100',
                endContent || showClear ? 'right-9' : 'right-2',
              )}
            >
              {([1, -1] as const).map((direction) => (
                <button
                  key={direction}
                  type="button"
                  tabIndex={-1}
                  aria-label={direction === 1 ? 'Incrementar' : 'Decrementar'}
                  onClick={() => step(direction)}
                  className={cn(
                    'flex flex-1 items-center justify-center px-1.5 text-muted-foreground',
                    'transition-colors hover:bg-muted hover:text-foreground active:bg-muted',
                    'focus-visible:outline-none',
                  )}
                >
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
                    <path d={direction === 1 ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} />
                  </svg>
                </button>
              ))}
            </div>
          ) : null}

          {showClear ? (
            <button
              type="button"
              aria-label="Limpiar"
              onClick={clear}
              className="absolute top-1/2 right-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ✕
            </button>
          ) : endContent ? (
            <span className="pointer-events-none absolute top-1/2 right-3 flex -translate-y-1/2 items-center text-muted-foreground">
              {endContent}
            </span>
          ) : null}

          {mounted && suggestions.length > 0 ? (
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              className="absolute top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-border bg-card py-1 shadow-lg will-change-transform"
            >
              {suggestions.map((s, i) => (
                <li
                  key={s}
                  id={`${listId}-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(s)}
                  className={cn(
                    'cursor-pointer px-3 py-2 text-sm text-foreground',
                    i === active && 'bg-muted',
                  )}
                >
                  {s}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {isInvalid && errorMessage ? (
          <p id={descId} className="text-xs text-destructive">
            {errorMessage}
          </p>
        ) : description ? (
          <p id={descId} className="text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
