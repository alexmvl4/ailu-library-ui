import { Pagination } from '@ailu-ui/react';
import { useState } from 'react';

export function PaginationPreview() {
  const [page, setPage] = useState(3);
  const total = 12;
  const pages = [1, 2, 3, 4].filter((p) => p <= total);

  return (
    <Pagination className="w-full max-w-lg">
      <Pagination.Summary>
        Mostrando {(page - 1) * 10 + 1}–{page * 10} de 120 socios
      </Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={page === 1}
            onPress={() => setPage((p) => Math.max(1, p - 1))}
          />
        </Pagination.Item>
        {pages.map((p) => (
          <Pagination.Item key={p}>
            <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
              {p}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Ellipsis />
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link isActive={page === total} onPress={() => setPage(total)}>
            {total}
          </Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Next
            isDisabled={page === total}
            onPress={() => setPage((p) => Math.min(total, p + 1))}
          />
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}
