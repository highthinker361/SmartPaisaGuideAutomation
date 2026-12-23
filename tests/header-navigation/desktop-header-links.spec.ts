import { test, expect } from '@playwright/test';

test.describe('Header Navigation', () => {
  test('Desktop header links navigate to their matching pages', async ({ page }) => {
    // 1. Start on a fresh page at the site home page and click the brand link.
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('https://smartpaisaguide.in/');
    await page.getByRole('banner').getByRole('link', { name: 'Smart Paisa Guide Smart Paisa Guide' }).click();
    await expect(page).toHaveURL('https://smartpaisaguide.in/index.html');
    await expect(page).toHaveTitle('Smart Paisa Guide | Learn Smart. Invest Better. Grow Wealth.');

    // 2. Return home before each header link and verify its route and page title.
    const destinations = [
      { name: 'Home', path: '/index.html', title: 'Smart Paisa Guide | Learn Smart. Invest Better. Grow Wealth.' },
      { name: 'Learn', path: '/pages/learn.html', title: 'Learn Finance & Investing | Smart Paisa Guide' },
      { name: 'Calculators', path: '/pages/calculators.html', title: 'Financial Calculators | Smart Paisa Guide' },
      { name: 'Blog', path: '/pages/blog.html', title: 'Blog | Smart Paisa Guide' },
      { name: 'About', path: '/pages/about.html', title: 'About Smart Paisa Guide | Learn Smart. Invest Better.' },
      { name: 'Contact', path: '/pages/contact.html', title: 'Contact Us | Smart Paisa Guide' },
    ];

    for (const destination of destinations) {
      await page.goto('https://smartpaisaguide.in/');
      const headerLink = page.getByRole('banner').getByRole('link', { name: destination.name, exact: true });
      await expect(headerLink).toBeVisible();
      await headerLink.click();
      await expect(page).toHaveURL(`https://smartpaisaguide.in${destination.path}`);
      await expect(page).toHaveTitle(destination.title);
    }
  });
});
