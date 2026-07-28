import * as React from 'react';
import { Spinner } from './spinner';
import { cn } from './cn';

export interface EntityOption<T = unknown> {
  id: string;
  /** Texto principal y valor de búsqueda. */
  label: string;
  /** Línea secundaria (correo, plan, teléfono…). */
  description?: string;
  icon?: React.ReactNode;
  isDisabled?: boolean;
  /** Entidad original, devuelta en `onSelect`. */
  data?: T;
}

export interface EntityAutoCompleteProps<T = unknown> {
  /** Opciones ya cargadas. Con `onSearch` son el resultado de la última búsqueda. */
  options: readonly EntityOption<T>[];
  value?: EntityOption<T> | null;
  defaultValue?: EntityOption<T> | null;
  onSelect?: (option: EntityOption<T> | null) => void;
  /**
   * Búsqueda remota. Si se omite, el filtrado se hace en memoria sobre
   * `options`.
   */
  onSearch?: (query: string) => void;
  /** Milisegundos de espera antes de disparar `onSearch`. */
  debounce?: number;
  isLoading?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  label?: React.ReactNode;
  placeholder?: string;
  emptyMessage?: React.ReactNode;
  /** Número mínimo de caracteres antes de buscar. */
  minChars?: number;
  className?: string;
  name?: string;
  'aria-label'?: string;
}

/**
 * Buscador de entidades con sugerencias (socios, planes, sucursales).
 *
 * Soporta filtrado local y búsqueda remota con debounce. La opción elegida se
 * devuelve entera —no solo su id— para evitar que el consumidor tenga que
 * volver a buscarla en su propia lista.
 */
export function EntityAutoComplete<T = unknown>({
  options,
  value,
  defaultValue,
  onSelect,
  onSearch,
  debounce = 250,
  isLoading = false,
  isDisabled = false,
  isInvalid = false,
  label,
  placeholder = 'Buscar…',
  emptyMessage = 'Sin resultados',
  minChars = 0,
  className,
  name,
  ...props
}: EntityAutoCompleteProps<T>) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<EntityOption<T> | null>(
    defaultValue ?? null,
  );
  const selected = isControlled ? value : internal;

  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listId = React.useId();

  // Con `onSearch` la lista ya viene filtrada del servidor; volver a filtrarla
  // aquí escondería resultados que el backend sí considera válidos.
  const visible = React.useMemo(() => {
    if (onSearch) return options;
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.description?.toLowerCase().includes(q),
    );
  }, [options, query, onSearch]);

  React.useEffect(() => {
    if (!onSearch) return;
    if (query.trim().length < minChars) return;
    const id = setTimeout(() => onSearch(query), debounce);
    return () => clearTimeout(id);
  }, [query, onSearch, debounce, minChars]);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const commit = (option: EntityOption<T> | null) => {
    if (!isControlled) setInternal(option);
    onSelect?.(option);
    setQuery('');
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (isDisabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActive((a) => Math.min(a + 1, visible.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      const option = visible[active];
      if (open && option && !option.isDisabled) {
        e.preventDefault();
        commit(option);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'Backspace' && !query && selected) {
      // Borrar con el campo vacío deshace la selección: es el gesto esperado
      // cuando el input muestra la entidad ya elegida.
      commit(null);
    }
  };

  const displayValue = open || !selected ? query : selected.label;

  return (
    <div className={cn('entity-autocomplete flex w-full flex-col gap-1', className)}>
      {label ? (
        <span className="text-sm font-medium text-foreground">{label}</span>
      ) : null}

      <div ref={rootRef} className="relative">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && visible[active] ? `${listId}-opt-${active}` : undefined
          }
          aria-label={props['aria-label']}
          aria-invalid={isInvalid || undefined}
          disabled={isDisabled}
          value={displayValue}
          placeholder={selected ? selected.label : placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className={cn(
            'flex h-10 w-full rounded-2xl border bg-card px-3 py-2 text-sm text-foreground transition-colors',
            'placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            'disabled:cursor-not-allowed disabled:opacity-50',
            isInvalid ? 'border-destructive' : 'border-border',
            (isLoading || selected) && 'pr-9',
          )}
        />

        {isLoading ? (
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
            <Spinner size="sm" color="current" />
          </span>
        ) : selected ? (
          <button
            type="button"
            aria-label="Limpiar selección"
            onClick={() => commit(null)}
            className="absolute top-1/2 right-2.5 flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : null}

        {open ? (
          <ul
            id={listId}
            role="listbox"
            className="absolute top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-border bg-card py-1 shadow-lg"
          >
            {query.trim().length < minChars ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                Escribe al menos {minChars} caracteres
              </li>
            ) : visible.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                {isLoading ? 'Buscando…' : emptyMessage}
              </li>
            ) : (
              visible.map((option, i) => (
                <li
                  key={option.id}
                  id={`${listId}-opt-${i}`}
                  role="option"
                  aria-selected={option.id === selected?.id}
                  aria-disabled={option.isDisabled}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => !option.isDisabled && commit(option)}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 px-3 py-2 text-sm',
                    i === active && !option.isDisabled && 'bg-muted',
                    option.isDisabled && 'cursor-not-allowed opacity-50',
                  )}
                >
                  {option.icon ? (
                    <span aria-hidden="true" className="flex shrink-0 items-center">
                      {option.icon}
                    </span>
                  ) : null}
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-foreground">{option.label}</span>
                    {option.description ? (
                      <span className="truncate text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>

      {name ? <input type="hidden" name={name} value={selected?.id ?? ''} /> : null}
    </div>
  );
}
