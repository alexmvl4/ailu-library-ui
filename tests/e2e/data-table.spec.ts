import { test, expect, type Locator } from '@playwright/test';

function fullTableOf(page: import('@playwright/test').Page): Locator {
  return page
    .locator('div.flex.w-full.flex-col.gap-3')
    .filter({ has: page.getByPlaceholder('Buscar socio o plan…') })
    .first();
}

async function ensureHydrated(fullTable: Locator): Promise<void> {
  const header = fullTable.locator('th').filter({ hasText: 'Asistencias' });
  await header.scrollIntoViewIfNeeded();
  await expect(async () => {
    await header.getByRole('button', { name: 'Asistencias' }).click();
    await expect(header).toHaveAttribute('aria-sort', /ascending|descending/);
  }).toPass();
}

test.describe('DataTable interactions', () => {
  test('sorting by a column header reorders the rows', async ({ page }) => {
    await page.goto('/components/data-table');

    const fullTable = fullTableOf(page);
    const header = fullTable.locator('th').filter({ hasText: 'Asistencias' });
    const firstRow = fullTable.locator('tbody tr').first();

    await header.scrollIntoViewIfNeeded();

    let initialName = '';
    await expect(async () => {
      initialName = (await firstRow.innerText()).trim();
      expect(initialName.length).toBeGreaterThan(0);
    }).toPass();

    await expect(async () => {
      await header.getByRole('button', { name: 'Asistencias' }).click();
      await expect(header).toHaveAttribute('aria-sort', 'ascending');
    }).toPass();

    const sortedName = (await firstRow.innerText()).trim();
    expect(sortedName).not.toBe(initialName);
  });

  test('searching filters the visible rows', async ({ page }) => {
    await page.goto('/components/data-table');

    const fullTable = fullTableOf(page);
    await ensureHydrated(fullTable);

    const rows = fullTable.locator('tbody tr');
    const search = fullTable.getByPlaceholder('Buscar socio o plan…');

    const initialCount = await rows.count();
    expect(initialCount).toBeGreaterThan(1);

    await search.fill('López');

    await expect(async () => {
      const filtered = await rows.count();
      expect(filtered).toBeGreaterThan(0);
      expect(filtered).toBeLessThan(initialCount);
    }).toPass();

    await expect(fullTable.getByText('Ana López')).toBeVisible();
  });

  test('pagination advances to the next page', async ({ page }) => {
    await page.goto('/components/data-table');

    const fullTable = fullTableOf(page);
    await ensureHydrated(fullTable);

    const indicator = fullTable.locator('p[aria-live="polite"]');
    const next = fullTable.getByRole('button', { name: 'Página siguiente' });

    await expect(indicator).toHaveText('1–6 de 16');

    await next.click();

    await expect(indicator).toHaveText('7–12 de 16');
  });
});
