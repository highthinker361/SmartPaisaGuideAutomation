import { test, expect } from '@playwright/test';

test.describe('Header Navigation', () => {
  test('Desktop Start Learning CTA navigates to Learn', async ({ page }) => {
    // 1. Start on a fresh page and use the desktop header CTA.
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('https://smartpaisaguide.in/');
    await page.getByRole('banner').getByRole('link', { name: 'Start Learning', exact: true }).click();
    await expect(page).toHaveURL('https://smartpaisaguide.in/pages/learn.html');
    await expect(page).toHaveTitle('Learn Finance & Investing | Smart Paisa Guide');
  });
});
