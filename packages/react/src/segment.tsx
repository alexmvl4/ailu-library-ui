import * as React from 'react';
import { cn } from './cn';

export type SegmentSize = 'sm' | 'md' | 'lg';
export type SegmentOrientation = 'horizontal' | 'vertical';
export type SegmentSelectionMode = 'single' | 'multiple';

export interface SegmentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  selectionMode?: SegmentSelectionMode;
  selectedKeys?: Iterable<string>;
  defaultSelectedKeys?: Iterable<string>;
  onSelectionChange?: (keys: Set<string>) => void;
  /** Impide dejar el grupo sin ninguna opción activa. */
  disallowEmptySelection?: boolean;
  orientation?: SegmentOrientation;
  size?: SegmentSize;
  /** Separa los botones en vez de agruparlos en un carril continuo. */
  isDetached?: boolean;
  fullWidth?: boolean;
  isDisabled?: boolean;
}

interface SegmentContextValue {
  size: SegmentSize;
  selected: Set<string>;
  isDisabled: boolean;
  isDetached: boolean;
  toggle: (id: string) => void;
}

const SegmentContext = React.createContext<SegmentContextValue | null>(null);

function useSegment() {
  const ctx = React.useContext(SegmentContext);
  if (!ctx) throw new Error('Segment.Item must be used within <Segment>');
  return ctx;
}

const sizes: Record<SegmentSize, string> = {
  sm: 'segment--sm h-7 px-2.5 text-xs',
  md: 'segment--md h-9 px-3 text-sm',
  lg: 'segment--lg h-10 px-4 text-sm',
};

/**
 * Control segmentado: un grupo de opciones excluyentes en un mismo carril.
 *
 * Frente a Tabs —que navega entre paneles— aquí no hay contenido asociado: el
 * grupo emite la selección y el consumidor decide qué hacer con ella.
 */
const SegmentRoot = React.forwardRef<HTMLDivElement, SegmentProps>(
  (
    {
      className,
      selectionMode = 'single',
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      disallowEmptySelection = false,
      orientation = 'horizontal',
      size = 'md',
      isDetached = false,
      fullWidth = false,
      isDisabled = false,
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
      if (isDisabled) return;
      const next = new Set(selected);
      if (selectionMode === 'single') {
        if (selected.has(id)) {
          if (disallowEmptySelection) return;
          next.clear();
        } else {
          next.clear();
          next.add(id);
        }
      } else if (next.has(id)) {
        if (disallowEmptySelection && next.size === 1) return;
        next.delete(id);
      } else {
        next.add(id);
      }
      if (!isControlled) setInternal(next);
      onSelectionChange?.(next);
    };

    /** Flechas para moverse entre opciones, como en una toolbar. */
    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const forward = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
      const back = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
      if (e.key !== forward && e.key !== back) return;
      const items = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>(
          '[data-slot="segment-item"]:not([disabled])',
        ),
      );
      const idx = items.indexOf(document.activeElement as HTMLButtonElement);
      if (idx === -1) return;
      e.preventDefault();
      const next =
        e.key === forward
          ? items[(idx + 1) % items.length]
          : items[(idx - 1 + items.length) % items.length];
      next?.focus();
    };

    return (
      <SegmentContext.Provider
        value={{ size, selected, isDisabled, isDetached, toggle }}
      >
        <div
          ref={ref}
          role={selectionMode === 'single' ? 'radiogroup' : 'group'}
          aria-orientation={orientation}
          aria-disabled={isDisabled || undefined}
          data-size={size}
          onKeyDown={onKeyDown}
          className={cn(
            'segment inline-flex',
            orientation === 'vertical' ? 'flex-col' : 'flex-row',
            isDetached
              ? 'segment--detached gap-1'
              : 'gap-1 rounded-lg bg-muted p-1',
            fullWidth && 'flex w-full',
            isDisabled && 'opacity-50',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </SegmentContext.Provider>
    );
  },
);
SegmentRoot.displayName = 'Segment';

export interface SegmentItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'id'> {
  id: string;
  isDisabled?: boolean;
}

export const SegmentItem = React.forwardRef<HTMLButtonElement, SegmentItemProps>(
  ({ className, id, isDisabled, children, ...props }, ref) => {
    const {
      size,
      selected,
      isDisabled: groupDisabled,
      isDetached,
      toggle,
    } = useSegment();
    const disabled = isDisabled || groupDisabled;
    const isSelected = selected.has(id);

    return (
      <button
        ref={ref}
        type="button"
        data-slot="segment-item"
        aria-pressed={isSelected}
        disabled={disabled}
        data-selected={isSelected || undefined}
        onClick={() => toggle(id)}
        className={cn(
          'segment__item inline-flex flex-1 items-center justify-center gap-1.5 rounded-md font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:pointer-events-none disabled:opacity-50',
          sizes[size],
          isSelected
            ? isDetached
              ? 'bg-primary text-on-primary'
              : 'bg-background text-foreground shadow-sm'
            : cn(
                'text-muted-foreground hover:text-foreground',
                isDetached && 'border border-border',
              ),
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
SegmentItem.displayName = 'Segment.Item';

/** Separador visual entre grupos de opciones. */
export const SegmentSeparator = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    aria-hidden="true"
    className={cn('segment__separator mx-0.5 w-px self-stretch bg-border', className)}
    {...props}
  />
));
SegmentSeparator.displayName = 'Segment.Separator';

type SegmentComponent = typeof SegmentRoot & {
  Root: typeof SegmentRoot;
  Item: typeof SegmentItem;
  Separator: typeof SegmentSeparator;
};

export const Segment = Object.assign(SegmentRoot, {
  Root: SegmentRoot,
  Item: SegmentItem,
  Separator: SegmentSeparator,
}) as SegmentComponent;
