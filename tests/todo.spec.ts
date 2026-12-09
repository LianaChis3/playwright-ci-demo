import { test, expect } from '@playwright/test';

test.describe('TodoMVC demo app', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('');
  });

  test('page has the correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/TodoMVC/);
  });

  test('can add a todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');
    await expect(page.getByTestId('todo-title')).toHaveText(['Buy milkkkk']);
  });

  test('can complete a todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Write tests');
    await input.press('Enter');
    await page.getByTestId('todo-item').getByRole('checkbox').check();
    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
  });

  test('item counter shows number of open items', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    for (const item of ['One', 'Two', 'Three']) {
      await input.fill(item);
      await input.press('Enter');
    }
    await expect(page.getByTestId('todo-count')).toContainText('3');
  });
});
