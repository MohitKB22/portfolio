import { expect, test } from '@playwright/test';

test.describe('portfolio', () => {
  test('renders the new positioning and no resume download', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mohit Barse');
    await expect(
      page.locator('main').getByText('Building AI. Deploying Solutions. Creating Impact.'),
    ).toBeVisible();
    await expect(
      page.locator('main').getByText('AI Engineer & FDE Enthusiast').first(),
    ).toBeVisible();
    await expect(page.locator('main').getByText('Pune, Maharashtra, India').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /resume/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /theme/i })).toHaveCount(0);
  });

  test('is dark only, whatever the system preference', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();
    await page.goto('/');
    const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(background).toBe('rgb(11, 16, 24)');
    await context.close();
  });

  test('shows exactly three featured projects on the homepage', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#projects article')).toHaveCount(3);
  });

  test('filters the projects page', async ({ page }) => {
    await page.goto('/projects');
    await page.getByRole('searchbox', { name: /search projects/i }).fill('langgraph');
    await expect(page.getByText(/^Showing \d+ of \d+ projects/)).toBeVisible();
  });

  test('opens a case study with the full structure', async ({ page }) => {
    await page.goto('/projects/controlplane');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Controlplane');
    for (const name of [
      'Problem',
      'Solution',
      'Architecture',
      'Technical implementation',
      'Results',
    ]) {
      await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    }
  });

  test('redirects renamed case studies', async ({ page }) => {
    await page.goto('/projects/agentic-cybersecurity-soc');
    await expect(page).toHaveURL(/\/projects\/threatflow$/);
  });

  test('links the thesis article to the thesis', async ({ page }) => {
    await page.goto('/blog/human-compatible-ai');
    await expect(page.getByRole('link', { name: /read the thesis/i }).first()).toHaveAttribute(
      'href',
      /drive\.google\.com/,
    );
  });

  test('validates the contact form before sending', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: /send message/i }).click();
    await expect(page.locator('#email-error')).toBeVisible();
  });

  test('serves SEO endpoints', async ({ request }) => {
    for (const path of ['/sitemap.xml', '/robots.txt', '/rss.xml']) {
      expect((await request.get(path)).status()).toBe(200);
    }
  });

  test('has one h1 and the primary navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main#main')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(await page.locator('h1').count()).toBe(1);
  });
});
