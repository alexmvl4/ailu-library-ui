import { useEffect, useState } from 'react';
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

const STORAGE_KEY = 'docs-sidebar-open';

export interface DocsSidebarProps {
  activeSlug?: string;
  baseHref?: string;
}

export function DocsSidebar({
  activeSlug,
  baseHref = '/components',
}: DocsSidebarProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'closed') setOpen(false);
    } catch {}
  }, []);

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'open' : 'closed');
      } catch {}
      return next;
    });
  };

  const groups = order
    .map((category) => ({
      category,
      label: categoryLabels[category],
      items: registry.filter((e) => e.category === category),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <nav
      aria-label="Navegación de componentes"
      data-testid="docs-sidebar"
      className={`w-full transition-all ${open ? 'lg:w-60' : 'lg:w-fit'}`}
    >
      <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <a
            href={baseHref}
            className="text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Todos los componentes
          </a>
          <button
            type="button"
            onClick={toggle}
            data-testid="sidebar-toggle"
            aria-expanded={open}
            aria-controls="docs-nav-list"
            aria-label={open ? 'Ocultar lista' : 'Mostrar lista'}
            title={open ? 'Ocultar lista' : 'Mostrar lista'}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <svg
              className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div
          id="docs-nav-list"
          className={`${open ? 'mt-5 space-y-6' : 'hidden'}`}
        >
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
      </div>
    </nav>
  );
}
