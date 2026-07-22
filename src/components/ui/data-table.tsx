import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export type DataTableAlign = 'left' | 'center' | 'right';

export interface DataTableColumn<T> {
  readonly key: string;
  readonly header: string;
  readonly accessor: (row: T) => string | number;
  readonly sortable?: boolean;
  readonly align?: DataTableAlign;
  readonly render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  readonly columns: readonly DataTableColumn<T>[];
  readonly data: readonly T[];
  readonly getRowId: (row: T) => string;
  readonly caption?: string;
  readonly searchable?: boolean;
  readonly searchPlaceholder?: string;
  readonly pageSize?: number;
  readonly selectable?: boolean;
  readonly emptyLabel?: string;
  readonly className?: string;
}

type SortDirection = 'asc' | 'desc' | null;

const alignClass: Record<DataTableAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

function ariaSortValue(direction: SortDirection): 'ascending' | 'descending' | 'none' {
  if (direction === 'asc') return 'ascending';
  if (direction === 'desc') return 'descending';
  return 'none';
}

export function DataTable<T>({
  columns,
  data,
  getRowId,
  caption,
  searchable = false,
  searchPlaceholder = 'Buscar…',
  pageSize = 10,
  selectable = false,
  emptyLabel = 'Sin resultados',
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState('');
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<SortDirection>(null);
  const [page, setPage] = React.useState(0);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const searchId = React.useId();

  const filtered = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return data;
    return data.filter((row) =>
      columns.some((col) => {
        const value = col.accessor(row);
        return String(value).toLowerCase().includes(term);
      }),
    );
  }, [data, columns, query]);

  const sorted = React.useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return filtered;
    const factor = sortDir === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const va = col.accessor(a);
      const vb = col.accessor(b);
      if (typeof va === 'number' && typeof vb === 'number') {
        return (va - vb) * factor;
      }
      return (
        String(va).localeCompare(String(vb), 'es', { numeric: true }) * factor
      );
    });
  }, [filtered, columns, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const start = currentPage * pageSize;
  const pageRows = sorted.slice(start, start + pageSize);

  React.useEffect(() => {
    setPage(0);
  }, [query, sortKey, sortDir]);

  function toggleSort(key: string) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('asc');
      return;
    }
    if (sortDir === 'asc') {
      setSortDir('desc');
      return;
    }
    if (sortDir === 'desc') {
      setSortKey(null);
      setSortDir(null);
      return;
    }
    setSortDir('asc');
  }

  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const pageIds = pageRows.map(getRowId);
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.has(id));

  function togglePage() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        pageIds.forEach((id) => next.delete(id));
      } else {
        pageIds.forEach((id) => next.add(id));
      }
      return next;
    });
  }

  const rangeStart = sorted.length === 0 ? 0 : start + 1;
  const rangeEnd = Math.min(start + pageSize, sorted.length);
  const colSpan = columns.length + (selectable ? 1 : 0);

  return (
    <div className={cn('flex w-full flex-col gap-3', className)}>
      {searchable ? (
        <div className="flex items-center justify-between gap-3">
          <label htmlFor={searchId} className="sr-only">
            Buscar en la tabla
          </label>
          <Input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="max-w-xs"
          />
          {selectable && selected.size > 0 ? (
            <span className="text-xs text-muted-foreground">
              {selected.size} seleccionados
            </span>
          ) : null}
        </div>
      ) : null}

      <Table>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            {selectable ? (
              <TableHead className="w-10">
                <Checkbox
                  checked={allPageSelected}
                  onChange={togglePage}
                  aria-label="Seleccionar página"
                />
              </TableHead>
            ) : null}
            {columns.map((col) => {
              const active = sortKey === col.key;
              const direction = active ? sortDir : null;
              const align = col.align ?? 'left';
              return (
                <TableHead
                  key={col.key}
                  scope="col"
                  aria-sort={
                    col.sortable ? ariaSortValue(direction) : undefined
                  }
                  className={alignClass[align]}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                        active && 'text-foreground',
                      )}
                    >
                      {col.header}
                      <span aria-hidden="true" className="text-xs">
                        {direction === 'asc'
                          ? '▲'
                          : direction === 'desc'
                            ? '▼'
                            : '↕'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={colSpan}
                className="py-10 text-center text-muted-foreground"
              >
                {emptyLabel}
              </TableCell>
            </TableRow>
          ) : (
            pageRows.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.has(id);
              return (
                <TableRow
                  key={id}
                  className={cn(isSelected && 'bg-muted/50')}
                  data-state={isSelected ? 'selected' : undefined}
                >
                  {selectable ? (
                    <TableCell className="w-10">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => toggleRow(id)}
                        aria-label="Seleccionar fila"
                      />
                    </TableCell>
                  ) : null}
                  {columns.map((col) => {
                    const align = col.align ?? 'left';
                    return (
                      <TableCell
                        key={col.key}
                        className={alignClass[align]}
                      >
                        {col.render ? col.render(row) : col.accessor(row)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {rangeStart}–{rangeEnd} de {sorted.length}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            aria-label="Página anterior"
          >
            Anterior
          </Button>
          <span className="text-xs text-muted-foreground">
            {currentPage + 1} / {pageCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={currentPage >= pageCount - 1}
            aria-label="Página siguiente"
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  );
}
