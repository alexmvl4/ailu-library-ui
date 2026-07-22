import { test, expect } from '@playwright/test';

test.describe('UI showcase gallery', () => {
  test('loads the gallery with 19 cards grouped by category', async ({
    page,
  }) => {
    await page.goto('/components');

    const componentCards = page.getByTestId('component-card');
    await expect(componentCards).toHaveCount(19);

    for (const id of ['inputs', 'display', 'data', 'navigation', 'overlay', 'feedback']) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
  });

  test('copy button on a CodeBlock copies the snippet', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/components');

    const firstCard = page
      .getByTestId('component-card')
      .filter({ has: page.getByRole('heading', { level: 3, name: 'Button' }) })
      .first();

    await firstCard.scrollIntoViewIfNeeded();

    const copyBtn = firstCard.getByTestId('copy-button');
    await expect(async () => {
      await firstCard.getByRole('tab', { name: 'Código' }).click();
      await expect(copyBtn).toHaveText('Copiar', { timeout: 1000 });
    }).toPass();

    await copyBtn.click();

    await expect(copyBtn).toHaveText('Copiado');

    const clipboard = await page.evaluate(() =>
      navigator.clipboard.readText(),
    );
    expect(clipboard).toContain('import { Button }');
  });

  test('theme toggle switches between light and dark', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');

    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(async () => {
      await page.getByRole('button', { name: 'Tema' }).click();
      await expect(html).toHaveAttribute('data-theme', 'dark', { timeout: 1000 });
    }).toPass();
    await page.getByRole('button', { name: 'Tema' }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('dialog preview opens and closes with Escape', async ({ page }) => {
    await page.goto('/components');

    const dialogCard = page
      .getByTestId('component-card')
      .filter({ has: page.getByRole('heading', { level: 3, name: 'Dialog' }) })
      .first();

    await dialogCard.scrollIntoViewIfNeeded();

    const dialog = page.getByRole('dialog');
    await expect(async () => {
      await dialogCard
        .getByRole('button', { name: 'Cancelar membresía' })
        .first()
        .click();
      await expect(dialog).toBeVisible({ timeout: 1000 });
    }).toPass();

    await expect(dialog.getByText('¿Cancelar tu membresía?')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });
});

test.describe('Landing page', () => {
  test('renders the hero with its primary calls to action', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 1, name: /la marca del gym/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Explorar componentes' }),
    ).toHaveAttribute('href', '/components');
    await expect(
      page.getByRole('link', { name: 'Explorar por categoría' }),
    ).toHaveAttribute('href', '#explora');
  });
});
