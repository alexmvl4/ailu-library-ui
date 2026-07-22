# @ailu-ui/data-table

A composable, accessible data table component for React with sorting, searching, and row selection.

## Installation

```bash
npm install @ailu-ui/data-table react react-dom
```

## Requirements

This package requires **Tailwind CSS v4+** with the following semantic tokens configured in your Tailwind configuration:

- Color tokens: `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--ring`, `--primary`, `--on-primary`, `--primary-deep`, `--secondary`, `--secondary-foreground`

The component uses utility classes like `text-muted-foreground`, `border-border`, `bg-muted/50`, `ring-ring`, etc. You must ensure these tokens are available in your Tailwind setup.

## Example Usage

```tsx
import { DataTable, type DataTableColumn } from '@ailu-ui/data-table';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const columns: DataTableColumn<User>[] = [
  {
    key: 'name',
    header: 'Name',
    accessor: (row) => row.name,
    sortable: true,
  },
  {
    key: 'email',
    header: 'Email',
    accessor: (row) => row.email,
  },
  {
    key: 'role',
    header: 'Role',
    accessor: (row) => row.role,
    align: 'center',
  },
];

const data: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { id: '2', name: 'Bob', email: 'bob@example.com', role: 'User' },
];

export function MyTable() {
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(row) => row.id}
      searchable
      selectable
      pageSize={10}
    />
  );
}
```

## API

### `DataTable<T>`

Main table component.

#### Props

- `columns: readonly DataTableColumn<T>[]` - Column definitions
- `data: readonly T[]` - Table data
- `getRowId: (row: T) => string` - Function to extract unique row IDs
- `caption?: string` - Accessible caption for the table
- `searchable?: boolean` - Enable search input (default: false)
- `searchPlaceholder?: string` - Placeholder for search input (default: "Buscar…")
- `pageSize?: number` - Rows per page (default: 10)
- `selectable?: boolean` - Enable row selection with checkboxes (default: false)
- `emptyLabel?: string` - Message when no results (default: "Sin resultados")
- `className?: string` - Additional CSS classes

### `DataTableColumn<T>`

Column definition type.

#### Properties

- `key: string` - Unique column identifier
- `header: string` - Column header text
- `accessor: (row: T) => string | number` - Function to extract value from row
- `sortable?: boolean` - Enable sorting on this column (default: false)
- `align?: 'left' | 'center' | 'right'` - Text alignment (default: "left")
- `render?: (row: T) => React.ReactNode` - Custom render function

## License

MIT
