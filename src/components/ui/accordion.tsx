import * as React from 'react';
import { cn } from '@/lib/utils';

interface AccordionContextValue {
  openItems: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const ItemContext = React.createContext<{ value: string; open: boolean } | null>(
  null,
);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'single' | 'multiple';
  defaultValue?: string[];
}

export function Accordion({
  type = 'single',
  defaultValue = [],
  className,
  children,
  ...props
}: AccordionProps) {
  const [openItems, setOpenItems] = React.useState<string[]>(defaultValue);
  const toggle = (value: string) => {
    setOpenItems((prev) => {
      const isOpen = prev.includes(value);
      if (type === 'single') return isOpen ? [] : [value];
      return isOpen ? prev.filter((v) => v !== value) : [...prev, value];
    });
  };
  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div
        className={cn('divide-y divide-border rounded-lg border border-border', className)}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const open = !!ctx?.openItems.includes(value);
  return (
    <ItemContext.Provider value={{ value, open }}>
      <div className={cn('px-4', className)} {...props}>
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(AccordionContext);
  const item = React.useContext(ItemContext);
  if (!ctx || !item) return null;
  return (
    <h3>
      <button
        type="button"
        aria-expanded={item.open}
        onClick={() => ctx.toggle(item.value)}
        className={cn(
          'flex w-full items-center justify-between py-4 text-left text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className={cn(
            'ml-2 shrink-0 transition-transform',
            item.open && 'rotate-180',
          )}
        >
          ▾
        </span>
      </button>
    </h3>
  );
}

export function AccordionContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const item = React.useContext(ItemContext);
  if (!item?.open) return null;
  return (
    <div
      className={cn('pb-4 text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
