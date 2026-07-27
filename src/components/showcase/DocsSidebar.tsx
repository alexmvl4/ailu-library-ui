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

function readInitialOpen() {
  if (typeof window === 'undefined') return true;
  return document.documentElement.dataset.sidebar !== 'closed';
}

export function DocsSidebar({
  activeSlug,
  baseHref = '/components',
}: DocsSidebarProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setOpen(readInitialOpen());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.sidebar = open ? 'open' : 'closed';
  }, [open]);

  const setOpenPersisted = (next: boolean) => {
    setOpen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'open' : 'closed');
    } catch {}
  };

  // En móvil el sidebar tapa el contenido: cerrarlo al navegar o con Escape.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPersisted(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const groups = order
    .map((category) => ({
      category,
      label: categoryLabels[category],
      items: registry.filter((e) => e.category === category),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenPersisted(true)}
        data-testid="sidebar-open"
        aria-expanded={open}
        aria-controls="docs-nav-list"
        aria-label="Mostrar componentes"
        title="Mostrar componentes"
        className="docs-sidebar-trigger fixed left-5 top-6 z-40 grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground shadow-soft transition-colors hover:bg-muted hover:text-foreground sm:left-8 sm:top-8"
      >
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 7h16M4 12h16M4 17h10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className="docs-sidebar-overlay fixed inset-0 z-40 bg-foreground/30 backdrop-blur-[2px]"
        onClick={() => setOpenPersisted(false)}
        aria-hidden="true"
      />

      <nav
        aria-label="Navegación de componentes"
        data-testid="docs-sidebar"
        className="docs-sidebar fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-card"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <a
            href={baseHref}
            className="text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Todos los componentes
          </a>
          <button
            type="button"
            onClick={() => setOpenPersisted(false)}
            data-testid="sidebar-toggle"
            aria-expanded={open}
            aria-controls="docs-nav-list"
            aria-label="Ocultar lista"
            title="Ocultar lista"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div id="docs-nav-list" className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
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
    </>
  );
}
