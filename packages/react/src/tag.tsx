import * as React from 'react';
import { cn } from './cn';

export type TagSize = 'sm' | 'md' | 'lg';
export type TagVariant = 'default' | 'surface';
export type TagSelectionMode = 'none' | 'single' | 'multiple';

export interface TagGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  selectionMode?: TagSelectionMode;
  selectedKeys?: Iterable<string>;
  defaultSelectedKeys?: Iterable<string>;
  onSelectionChange?: (keys: Set<string>) => void;
  disabledKeys?: Iterable<string>;
  isDisabled?: boolean;
  /** Al definirlo, cada tag muestra su botón de quitar. */
  onRemove?: (keys: Set<string>) => void;
  size?: TagSize;
  variant?: TagVariant;
  /** Etiqueta del grupo. Requerida si no hay `aria-label`. */
  label?: string;
}

interface TagGroupContextValue {
  size: TagSize;
  variant: TagVariant;
  selectionMode: TagSelectionMode;
  selected: Set<string>;
  disabledKeys: Set<string>;
  isDisabled: boolean;
  toggle: (id: string) => void;
  remove?: (id: string) => void;
}

const TagGroupContext = React.createContext<TagGroupContextValue | null>(null);

function useTagGroup() {
  const ctx = React.useContext(TagGroupContext);
  if (!ctx) throw new Error('Tag must be used within <TagGroup>');
  return ctx;
}

const sizes: Record<TagSize, string> = {
  sm: 'tag--sm h-6 px-2 text-xs gap-1',
  md: 'tag--md h-7 px-2.5 text-sm gap-1.5',
  lg: 'tag--lg h-8 px-3 text-sm gap-2',
};

/**
 * Grupo de etiquetas seleccionables y/o descartables.
 *
 * A diferencia de `Chip` —puramente presentacional— el TagGroup gestiona
 * selección y navegación con flechas entre sus miembros.
 */
const TagGroupRoot = React.forwardRef<HTMLDivElement, TagGroupProps>(
  (
    {
      className,
      selectionMode = 'none',
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      disabledKeys,
      isDisabled = false,
      onRemove,
      size = 'md',
      variant = 'default',
      label,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = selectedKeys !== undefined;
    const [internal, setInternal] = React.useState<Set<string>>(
      () => new Set(defaultSelectedKeys ?? []),
    );
    const selected = isControlled ? new Set(selectedKeys) : internal;

    const toggle = (id: string) => {
      if (selectionMode === 'none' || isDisabled) return;
      const next = new Set(selected);
      if (selectionMode === 'single') {
        next.clear();
        if (!selected.has(id)) next.add(id);
      } else if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      if (!isControlled) setInternal(next);
      onSelectionChange?.(next);
    };

    return (
      <TagGroupContext.Provider
        value={{
          size,
          variant,
          selectionMode,
          selected,
          disabledKeys: new Set(disabledKeys ?? []),
          isDisabled,
          toggle,
          remove: onRemove ? (id) => onRemove(new Set([id])) : undefined,
        }}
      >
        <div
          ref={ref}
          data-size={size}
          data-variant={variant}
          className={cn('tag-group flex flex-col gap-2', className)}
          {...props}
        >
          {label ? (
            <span className="text-sm font-medium text-foreground">{label}</span>
          ) : null}
          {children}
        </div>
      </TagGroupContext.Provider>
    );
  },
);
TagGroupRoot.displayName = 'TagGroup';

export interface TagListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido mostrado cuando la lista está vacía. */
  renderEmptyState?: () => React.ReactNode;
}

export const TagList = React.forwardRef<HTMLDivElement, TagListProps>(
  ({ className, renderEmptyState, children, ...props }, ref) => {
    const { selectionMode } = useTagGroup();
    const isEmpty = React.Children.count(children) === 0;

    /** Flechas para moverse entre tags, como en una toolbar. */
    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tags = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>('[data-slot="tag"]'),
      );
      const idx = tags.indexOf(document.activeElement as HTMLElement);
      if (idx === -1) return;
      e.preventDefault();
      const next =
        e.key === 'ArrowRight'
          ? tags[(idx + 1) % tags.length]
          : tags[(idx - 1 + tags.length) % tags.length];
      next?.focus();
    };

    return (
      <div
        ref={ref}
        role={selectionMode === 'none' ? 'list' : 'listbox'}
        aria-multiselectable={selectionMode === 'multiple' || undefined}
        onKeyDown={onKeyDown}
        className={cn('tag-group__list flex flex-wrap items-center gap-2', className)}
        {...props}
      >
        {isEmpty && renderEmptyState ? renderEmptyState() : children}
      </div>
    );
  },
);
TagList.displayName = 'TagGroup.List';

export interface TagProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'id'> {
  id: string;
  /** Representación textual para lectores de pantalla. */
  textValue?: string;
  isDisabled?: boolean;
}

const TagRoot = React.forwardRef<HTMLDivElement, TagProps>(
  ({ className, id, textValue, isDisabled, children, ...props }, ref) => {
    const {
      size,
      variant,
      selectionMode,
      selected,
      disabledKeys,
      isDisabled: groupDisabled,
      toggle,
      remove,
    } = useTagGroup();

    const disabled = isDisabled || groupDisabled || disabledKeys.has(id);
    const isSelected = selected.has(id);
    const selectable = selectionMode !== 'none';

    return (
      <div
        ref={ref}
        data-slot="tag"
        role={selectable ? 'option' : 'listitem'}
        aria-selected={selectable ? isSelected : undefined}
        aria-disabled={disabled || undefined}
        aria-label={textValue}
        tabIndex={disabled ? -1 : 0}
        data-selected={isSelected || undefined}
        onClick={() => !disabled && toggle(id)}
        onKeyDown={(e) => {
          if (!selectable || disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle(id);
          }
        }}
        className={cn(
          'tag inline-flex items-center rounded-full border font-medium outline-none transition-colors',
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          sizes[size],
          isSelected
            ? 'border-transparent bg-primary text-on-primary'
            : variant === 'surface'
              ? 'border-border bg-card text-foreground'
              : 'border-transparent bg-muted text-foreground',
          selectable && !disabled && 'cursor-pointer',
          !isSelected && selectable && !disabled && 'hover:border-border',
          disabled && 'cursor-not-allowed opacity-50',
          className,
        )}
        {...props}
      >
        {children}
        {remove ? <TagRemoveButton tagId={id} disabled={disabled} /> : null}
      </div>
    );
  },
);
TagRoot.displayName = 'Tag';

interface TagRemoveButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  tagId?: string;
  disabled?: boolean;
}

/** Botón de quitar. Se renderiza solo si el grupo define `onRemove`. */
export const TagRemoveButton = React.forwardRef<
  HTMLButtonElement,
  TagRemoveButtonProps
>(({ className, tagId, disabled, children, ...props }, ref) => {
  const { remove } = useTagGroup();
  return (
    <button
      ref={ref}
      type="button"
      // `stopPropagation`: sin esto el clic también alcanzaría al tag y
      // alternaría su selección justo antes de quitarlo.
      onClick={(e) => {
        e.stopPropagation();
        if (tagId) remove?.(tagId);
      }}
      disabled={disabled}
      aria-label="Quitar"
      tabIndex={-1}
      className={cn(
        'tag__remove -mr-1 ml-0.5 inline-flex size-4 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none',
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      )}
    </button>
  );
});
TagRemoveButton.displayName = 'Tag.RemoveButton';

type TagComponent = typeof TagRoot & {
  RemoveButton: typeof TagRemoveButton;
};

export const Tag = Object.assign(TagRoot, {
  RemoveButton: TagRemoveButton,
}) as TagComponent;

type TagGroupComponent = typeof TagGroupRoot & {
  Root: typeof TagGroupRoot;
  List: typeof TagList;
  Tag: typeof Tag;
};

export const TagGroup = Object.assign(TagGroupRoot, {
  Root: TagGroupRoot,
  List: TagList,
  Tag,
}) as TagGroupComponent;
