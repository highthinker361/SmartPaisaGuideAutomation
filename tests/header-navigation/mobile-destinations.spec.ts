import { test, expect } from '@playwright/test';

test.describe('Header Navigation', () => {
  test('Mobile primary navigation reaches the correct destinations', async ({ page }) => {
    // 1. Start fresh at the mobile viewport for each primary header destination.
    await page.setViewportSize({ width: 390, height: 844 });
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
      const header = page.getByRole('banner');
      await header.getByRole('button', { name: 'Open navigation menu' }).click();
      const destinationLink = header.getByRole('link', { name: destination.name, exact: true });
      await expect(destinationLink).toBeVisible();
      await destinationLink.click();
      await expect(page).toHaveURL(`https://smartpaisaguide.in${destination.path}`);
      await expect(page).toHaveTitle(destination.title);
    }
  });
});
