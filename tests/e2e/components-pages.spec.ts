import { test, expect } from '@playwright/test';

test.describe('Per-component pages', () => {
  test('index lists the 19 components with links', async ({ page }) => {
    await page.goto('/components');

    await expect(page.getByTestId('component-card')).toHaveCount(19);
    await expect(page.getByTestId('component-link')).toHaveCount(19);
    await expect(
      page.getByRole('link', { name: 'Ver Button →' }),
    ).toHaveAttribute('href', '/components/button');
  });

  test('button slug page renders its preview and snippet', async ({ page }) => {
    await page.goto('/components/button');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Button' }),
    ).toBeVisible();

    const card = page.getByTestId('component-card').first();
    await expect(card.getByRole('tab', { name: 'Preview' })).toBeVisible();

    await expect(async () => {
      await card.getByRole('tab', { name: 'Código' }).click();
      await expect(card.getByText('import { Button }')).toBeVisible({
        timeout: 1000,
      });
    }).toPass();
  });

  test('dialog slug page renders and opens its dialog', async ({ page }) => {
    await page.goto('/components/dialog');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Dialog' }),
    ).toBeVisible();

    await expect(async () => {
      await page
        .getByRole('button', { name: 'Cancelar membresía' })
        .first()
        .click();
      await expect(page.getByRole('dialog')).toBeVisible({ timeout: 1000 });
    }).toPass();
  });
});

test.describe('Dialog focus trap', () => {
  test('Tab keeps focus inside the modal and Escape closes it', async ({
    page,
  }) => {
    await page.goto('/components/dialog');

    const dialog = page.getByRole('dialog');
    await expect(async () => {
      await page
        .getByRole('button', { name: 'Cancelar membresía' })
        .first()
        .click();
      await expect(dialog).toBeVisible({ timeout: 1000 });
    }).toPass();

    const focusInsideDialog = () =>
      page.evaluate(() => {
        const active = document.activeElement;
        const dlg = document.querySelector('[role="dialog"]');
        return !!(active && dlg && dlg.contains(active));
      });

    expect(await focusInsideDialog()).toBe(true);

    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press('Tab');
      expect(await focusInsideDialog()).toBe(true);
    }

    await page.keyboard.press('Shift+Tab');
    expect(await focusInsideDialog()).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });
});

test.describe('DropdownMenu keyboard', () => {
  test('opening focuses a menuitem and arrows move focus', async ({ page }) => {
    await page.goto('/components/dropdown-menu');

    const menu = page.getByRole('menu');
    await expect(async () => {
      await page.getByRole('button', { name: 'Acciones del socio' }).click();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass();

    const activeMenuText = () =>
      page.evaluate(() => {
        const active = document.activeElement;
        return {
          role: active?.getAttribute('role') ?? null,
          text: active?.textContent?.trim() ?? null,
        };
      });

    expect(await activeMenuText()).toEqual({
      role: 'menuitem',
      text: 'Ver perfil',
    });

    await page.keyboard.press('ArrowDown');
    expect(await activeMenuText()).toEqual({
      role: 'menuitem',
      text: 'Editar plan',
    });

    await page.keyboard.press('ArrowUp');
    expect(await activeMenuText()).toEqual({
      role: 'menuitem',
      text: 'Ver perfil',
    });
  });
});

test.describe('Select aria-activedescendant', () => {
  test('combobox exposes aria-activedescendant when open', async ({ page }) => {
    await page.goto('/components/select');

    const combobox = page.getByRole('combobox', { name: 'Clase' });
    await expect(combobox).not.toHaveAttribute('aria-activedescendant', /.+/);

    await expect(async () => {
      await combobox.click();
      await expect(page.getByRole('listbox')).toBeVisible({ timeout: 1000 });
    }).toPass();

    const activeId = await combobox.getAttribute('aria-activedescendant');
    expect(activeId).toBeTruthy();
    const activeRole = await page.evaluate(
      (id) => document.getElementById(id)?.getAttribute('role') ?? null,
      activeId!,
    );
    expect(activeRole).toBe('option');
  });
});

test.describe('Docs sidebar', () => {
  test('lists the categories and every component link', async ({ page }) => {
    await page.goto('/components');

    const sidebar = page.getByTestId('docs-sidebar');
    await expect(sidebar).toBeVisible();

    for (const label of [
      'Formularios',
      'Presentación',
      'Datos',
      'Navegación',
      'Overlays',
      'Feedback',
    ]) {
      await expect(
        sidebar.getByRole('paragraph').filter({ hasText: label }).first(),
      ).toBeVisible();
    }

    await expect(
      sidebar.getByRole('link', { name: 'Button', exact: true }),
    ).toHaveAttribute('href', '/components/button');
  });

  test('a sidebar link navigates to the component page', async ({ page }) => {
    await page.goto('/components');

    await page
      .getByTestId('docs-sidebar')
      .getByRole('link', { name: 'Dialog', exact: true })
      .click();

    await expect(page).toHaveURL(/\/components\/dialog$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Dialog' }),
    ).toBeVisible();
  });
});
