import * as React from 'react';
import { cn } from './cn';
import { fieldClass } from './custom-format-input';

export interface AutoCompleteProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'onSelect'> {
  /** Sugerencias sobre las que filtrar. */
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Se dispara al elegir una sugerencia, no al teclear. */
  onSelect?: (value: string) => void;
  /** Máximo de sugerencias visibles. */
  maxItems?: number;
  /** Filtro propio. Por defecto, coincidencia por substring sin distinguir mayúsculas. */
  filter?: (option: string, query: string) => boolean;
  label?: React.ReactNode;
  emptyMessage?: React.ReactNode;
  isInvalid?: boolean;
  wrapperClassName?: string;
}

/**
 * Campo de texto libre con sugerencias.
 *
 * A diferencia de `Select`, el valor no está limitado a la lista: las opciones
 * solo aceleran la escritura. Para elegir una entidad concreta, con id y datos
 * asociados, usa `EntityAutoComplete`.
 */
export const AutoComplete = React.forwardRef<HTMLInputElement, AutoCompleteProps>(
  (
    {
      className,
      wrapperClassName,
      options,
      value,
      defaultValue,
      onValueChange,
      onSelect,
      maxItems = 8,
      filter,
      label,
      emptyMessage = 'Sin coincidencias',
      isInvalid,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue ?? '');
    const current = isControlled ? value : internal;
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const listId = React.useId();
    const inputId = `${listId}-input`;

    const matches = React.useMemo(() => {
      const query = current.trim().toLowerCase();
      const test =
        filter ?? ((option: string, q: string) => option.toLowerCase().includes(q));
      return (query ? options.filter((o) => test(o, query)) : options).slice(0, maxItems);
    }, [options, current, filter, maxItems]);

    React.useEffect(() => {
      if (!open) return;
      const onClick = (e: MouseEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener('mousedown', onClick);
      return () => document.removeEventListener('mousedown', onClick);
    }, [open]);

    const commit = (next: string) => {
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
      onSelect?.(next);
      setOpen(false);
    };

    return (
      <div className={cn('auto-complete flex w-full flex-col gap-1', wrapperClassName)}>
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
          </label>
        ) : null}

        <div ref={rootRef} className="relative">
          <input
            ref={ref}
            id={inputId}
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && matches[active] ? `${listId}-opt-${active}` : undefined}
            aria-invalid={isInvalid || undefined}
            value={current}
            onChange={(e) => {
              const next = e.target.value;
              if (!isControlled) setInternal(next);
              onValueChange?.(next);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (!open) setOpen(true);
                else setActive((a) => Math.min(a + 1, matches.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === 'Enter' && open && matches[active]) {
                e.preventDefault();
                commit(matches[active] as string);
              } else if (e.key === 'Escape') {
                setOpen(false);
              }
              props.onKeyDown?.(e);
            }}
            className={cn(
              fieldClass,
              isInvalid ? 'border-destructive' : 'border-border',
              className,
            )}
            {...props}
          />

          {open ? (
            <ul
              id={listId}
              role="listbox"
              className="absolute top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-border bg-card py-1 shadow-lg"
            >
              {matches.length === 0 ? (
                <li className="px-3 py-2 text-sm text-muted-foreground">{emptyMessage}</li>
              ) : (
                matches.map((option, i) => (
                  <li
                    key={option}
                    id={`${listId}-opt-${i}`}
                    role="option"
                    aria-selected={option === current}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => commit(option)}
                    className={cn(
                      'cursor-pointer px-3 py-2 text-sm text-foreground',
                      i === active && 'bg-muted',
                    )}
                  >
                    {option}
                  </li>
                ))
              )}
            </ul>
          ) : null}
        </div>
      </div>
    );
  },
);
AutoComplete.displayName = 'AutoComplete';
