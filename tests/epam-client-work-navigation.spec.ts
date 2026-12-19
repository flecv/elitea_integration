import { test, expect } from '@playwright/test';

test.describe('EPAM client work navigation', () => {
  test('navigate from Services to Client Work', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    await page.locator("a.top-navigation__item-link.js-op[href='/services']").click();
    await expect(page).toHaveURL('https://www.epam.com/services');

    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    await expect(page).toHaveURL('https://www.epam.com/services/client-work');
    await expect(page.getByRole('heading', { name: 'Client Work', level: 1 })).toBeVisible();
  });
});
