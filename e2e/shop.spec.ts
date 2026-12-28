import { test, expect } from '@playwright/test';

test('add product to cart', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'add to cart' }).first().click();

  await expect(page.getByRole('list', { name: 'Cart' }).getByRole('listitem')).toHaveCount(1);

  await expect(page.getByText('Items quantity: 1')).toBeVisible();
});

test('change product quantity', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'add to cart' }).first().click();

  await page.getByRole('button', { name: '+', exact: true }).click();

  await expect(page.getByText('Items quantity: 2')).toBeVisible();

  await page.getByRole('button', { name: '-', exact: true }).click();

  await expect(page.getByText('Items quantity: 1')).toBeVisible();
});

test('cart persists after reload', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'add to cart' }).first().click();

  await expect(page.getByText('Items quantity: 1')).toBeVisible();

  await page.reload();

  await expect(page.getByText('Items quantity: 1')).toBeVisible();

  await expect(page.getByRole('list', { name: 'Cart' }).getByRole('listitem')).toHaveCount(1);
});

test('toggle theme', async ({ page }) => {
  await page.goto('/');

  const themeButtons = page.locator('[aria-label="Select theme"] button');

  await themeButtons.nth(1).click();

  await expect(page.locator('main')).toHaveClass('app app--dark');

  await themeButtons.nth(0).click();

  await expect(page.locator('main')).toHaveClass('app app--light');
});
