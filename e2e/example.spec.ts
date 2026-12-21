import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.

test('Next and Previous change the catalog page', async ({ page }) => {
  await page.goto('/?page=1');

  const firstCharacter = page.locator('a[href^="/character/"]').first();
  await expect(firstCharacter).toBeVisible();
  const firstPageName = (await firstCharacter.innerText()).trim();

  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '2');
  await expect(firstCharacter).toBeVisible();
  await expect(firstCharacter).not.toHaveText(firstPageName);

  await page.getByRole('button', { name: 'Previous' }).click();

  await expect(page).toHaveURL((url) => url.searchParams.get('page') === '1');
  await expect(firstCharacter).toHaveText(firstPageName);
});

test('closing a character card keeps the catalog on page two', async ({ page }) => {
  await page.goto('/?page=2');

  const characterLink = page.locator('a[href^="/character/"]').first();
  await expect(characterLink).toBeVisible();
  const characterName = (await characterLink.innerText()).trim();

  await characterLink.click();

  const cardName = page.getByText(`Name: ${characterName}`, { exact: true });
  await expect(page).toHaveURL(
    (url) => /^\/character\/\d+$/u.test(url.pathname) && url.searchParams.get('page') === '2',
  );
  await expect(cardName).toBeVisible();
  await expect(characterLink).toBeVisible();

  await page.getByRole('link', { name: 'Close Card' }).click();

  await expect(page).toHaveURL(
    (url) => url.pathname === '/' && url.searchParams.get('page') === '2',
  );
  await expect(cardName).toHaveCount(0);
  await expect(characterLink).toBeVisible();
});

test('searching from page two starts the results on page one', async ({ page }) => {
  await page.goto('/?page=2');

  await page.getByPlaceholder('Search characters...').fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(
    (url) => url.searchParams.get('search') === 'rick' && url.searchParams.get('page') === '1',
  );
  await expect(page.getByRole('link', { name: 'Rick Sanchez', exact: true })).toBeVisible();
});

test('the link on the 404 page takes the user back to the catalog', async ({ page }) => {
  await page.goto('/does-not-exist');

  const notFoundHeading = page.getByRole('heading', { name: '404: Page Not Found' });
  await expect(notFoundHeading).toBeVisible();

  await page.getByRole('link', { name: 'Go back to the homepage' }).click();

  await expect(page).toHaveURL(
    (url) => url.pathname === '/' && url.searchParams.get('page') === '1',
  );
  await expect(notFoundHeading).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Pagination' })).toBeVisible();
});
