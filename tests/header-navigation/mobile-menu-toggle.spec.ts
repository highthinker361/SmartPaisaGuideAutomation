import { test, expect } from '@playwright/test';

test.describe('Header Navigation', () => {
  test('Mobile menu toggles with keyboard and pointer', async ({ page }) => {
    // 1. Start on a fresh page at the mobile viewport.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('https://smartpaisaguide.in/');

    const header = page.getByRole('banner');
    const menuButton = header.getByRole('button', { name: 'Open navigation menu' });
    const primaryLinks = ['Home', 'Learn', 'Calculators', 'Blog', 'About', 'Contact'];

    await expect(header.getByRole('link', { name: 'Smart Paisa Guide Smart Paisa Guide' })).toBeVisible();
    await expect(menuButton).toBeVisible();
    for (const name of primaryLinks) {
      await expect(header.getByRole('link', { name, exact: true })).toBeHidden();
    }

    // 2. Focus the named menu button and toggle the menu with Enter.
    await menuButton.focus();
    await page.keyboard.press('Enter');
    for (const name of primaryLinks) {
      await expect(header.getByRole('link', { name, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Enter');
    for (const name of primaryLinks) {
      await expect(header.getByRole('link', { name, exact: true })).toBeHidden();
    }

    // 3. Open and close the menu with pointer activation.
    await menuButton.click();
    await expect(header.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
    await menuButton.click();
    for (const name of primaryLinks) {
      await expect(header.getByRole('link', { name, exact: true })).toBeHidden();
    }
  });
});
