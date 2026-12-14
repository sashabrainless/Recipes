import { test, expect } from '@playwright/test';

test('creates recipe and marks it as cooked', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва рецепта').fill('Паста Карбонара');
  await page.getByLabel('Час приготування (хв)').fill('25');
  await page.getByRole('button', { name: 'Додати' }).click();

  await expect(page.getByRole('status')).toHaveText('Рецепт додано');
  await page.getByRole('button', { name: 'Приготувати Паста Карбонара' }).click();
  await expect(
    page.getByText('Паста Карбонара (25 хв) — приготовано', { exact: true })
  ).toBeVisible();
});

test('rejects recipe with out-of-range minutes', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва рецепта').fill('Довге печиво');
  await page.getByLabel('Час приготування (хв)').fill('300');
  await page.getByRole('button', { name: 'Додати' }).click();

  await expect(page.getByRole('status')).toHaveText('Некоректні дані рецепта');
});