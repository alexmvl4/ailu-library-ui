import { useState } from 'react';
import {
  categoryLabels,
  registry,
  type ComponentCategory,
} from '@/registry/components';

const order: ComponentCategory[] = [
  'inputs',
  'display',
  'data',
  'navigation',
  'overlay',
  'feedback',
];

export interface DocsSidebarProps {
  activeSlug?: string;
  baseHref?: string;
}

export function DocsSidebar({
  activeSlug,
  baseHref = '/components',
}: DocsSidebarProps) {
  const [open, setOpen] = useState(false);

  const groups = order
    .map((category) => ({
      category,
      label: categoryLabels[category],
      items: registry.filter((e) => e.category === category),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <nav aria-label="Navegación de componentes" data-testid="docs-sidebar">
      <button
        type="button"
        className="mb-4 flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground lg:hidden"
        aria-expanded={open}
        aria-controls="docs-nav-list"
        onClick={() => setOpen((v) => !v)}
      >
        Navegación
        <span
          aria-hidden="true"
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>

      <div
        id="docs-nav-list"
        className={`${open ? 'block' : 'hidden'} space-y-6 lg:block`}
      >
        <a
          href={baseHref}
          className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
        >
          Todos los componentes
        </a>
        {groups.map((group) => (
          <div key={group.category}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </p>
            <ul className="space-y-0.5 border-l border-border">
              {group.items.map((item) => {
                const active = item.slug === activeSlug;
                return (
                  <li key={item.slug}>
                    <a
                      href={`${baseHref}/${item.slug}`}
                      aria-current={active ? 'page' : undefined}
                      className={`-ml-px flex items-center border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                        active
                          ? 'border-primary font-medium text-primary'
                          : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
