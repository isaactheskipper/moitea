import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const routes = [
  { path: '/', name: 'home', heading: 'Moi Tea Girls Senior School' },
  { path: '/about', name: 'about', heading: 'Rooted in Kericho' },
  { path: '/academics', name: 'academics', heading: 'Learning with rigour' },
  { path: '/student-life', name: 'student-life', heading: 'A community to belong to' },
  { path: '/news', name: 'news', heading: 'The school' },
  { path: '/admissions', name: 'admissions', heading: 'Begin with the official process' },
  { path: '/gallery', name: 'gallery', heading: 'Learning, friendship' },
  { path: '/contact', name: 'contact', heading: 'Let’s talk about her next step' },
] as const;

const viewports = [
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1024x768', width: 1024, height: 768 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'mobile-393x852', width: 393, height: 852 },
  { name: 'mobile-360x800', width: 360, height: 800 },
] as const;

async function loadWholePage(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
      window.scrollTo(0, y);
      await pause(45);
    }
    window.scrollTo(0, 0);
    await pause(180);
  });
}

for (const viewport of viewports) {
  test(`visual QA: all routes at ${viewport.name}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    mkdirSync('screenshots', { recursive: true });

    for (const route of routes) {
      await page.goto(route.path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator('footer')).toHaveCount(1);

      await page.screenshot({ path: `screenshots/${viewport.name}-${route.name}-hero.png` });
      await loadWholePage(page);

      const brokenImages = await page.locator('img').evaluateAll((images) =>
        images.filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.getAttribute('src')),
      );
      expect(brokenImages, `${route.path} contains broken images`).toEqual([]);

      const overflow = await page.evaluate(() => ({
        viewport: window.innerWidth,
        page: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(overflow.page, `${route.path} overflows horizontally: ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(viewport.width + 1);
      expect(overflow.body, `${route.path} body overflows horizontally: ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(viewport.width + 1);
    }

    expect(errors).toEqual([]);
  });
}

test('desktop navigation opens independent routes and marks the active page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });

  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rooted in Kericho');
  await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');

  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Admissions' }).count();
  await page.locator('.site-header__cta').click();
  await expect(page).toHaveURL(/\/admissions$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Begin with the\s*official process/);
});

test('mobile navigation opens, traps attention, and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const toggle = page.getByRole('button', { name: 'Open navigation menu' });
  await toggle.click();
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await expect(page.getByRole('dialog', { name: 'Site navigation' }).getByRole('link', { name: 'Gallery' })).toBeVisible();
  await page.screenshot({ path: 'screenshots/mobile-navigation.png' });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toHaveCount(0);
  await expect(toggle).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'visible');
});

test('gallery filters work and update the visible image count', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/gallery', { waitUntil: 'networkidle' });
  await expect(page.locator('.gallery-card')).toHaveCount(8);
  await page.getByRole('button', { name: /^Academic/ }).click();
  await expect(page.locator('.gallery-card')).toHaveCount(2);
  await expect(page.getByRole('button', { name: /^Academic/ })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /^Sport/ }).click();
  await expect(page.locator('.gallery-card')).toHaveCount(1);
});

test('admissions guidance can be expanded and points to the official process', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/admissions', { waitUntil: 'networkidle' });
  const faq = page.getByText('What are the current fees and deadlines?');
  await faq.click();
  await expect(faq.locator('xpath=..')).toHaveAttribute('open', '');
  await expect(page.getByRole('link', { name: 'Check the placement platform' })).toHaveAttribute('href', /placement\.education\.go\.ke/);
});

test('contact form creates a transparent mail-app draft without a false success message', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contact', { waitUntil: 'networkidle' });
  await page.getByLabel('Parent / guardian name').fill('Test Guardian');
  await page.getByLabel('Your email address').fill('guardian@example.com');
  await page.getByLabel('Enquiry topic').selectOption('Joining instructions');
  await page.getByLabel('Message').fill('Please confirm the current Grade 10 joining instructions.');
  await page.getByRole('button', { name: 'Draft enquiry email' }).click();
  await expect(page.getByRole('status')).toContainText('Review and send it to complete your enquiry');
  await expect(page.getByLabel('Message')).toHaveValue('Please confirm the current Grade 10 joining instructions.');
});

test('hero organic background shapes and student photograph remain visible', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('.hero__shape')).toHaveCount(7);
  await expect(page.locator('.hero__student-image img')).toBeVisible();
  await expect(page.locator('.hero__student-image img')).toHaveCSS('opacity', '1');
  await expect(page.locator('.hero__word--moi')).toHaveCount(0);
  await expect(page.locator('.hero__word--tea')).toHaveCount(0);
  await expect(page.locator('.hero__word--girls')).toHaveCount(0);
});

test('loading screen appears on initial load and dismisses when ready', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  // Loading screen should be present immediately on navigation.
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#loading-screen')).toBeVisible();
  await expect(page.locator('.loading__word--line1')).toHaveText('MOI TEA');
  await expect(page.locator('.loading__word--line2')).toHaveText('GIRLS SENIOR SCHOOL');

  // It should dismiss once the application is ready.
  await expect(page.locator('#loading-screen')).toBeHidden({ timeout: 10000 });

  // Homepage content should be visible after loading screen is gone.
  await expect(page.locator('.hero__title')).toBeVisible();
  await expect(page.locator('.hero__shape')).toHaveCount(7);
});

test('loading screen does not reappear during internal navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });

  // Wait for loading screen to be gone.
  await expect(page.locator('#loading-screen')).toBeHidden({ timeout: 10000 });

  // Navigate to another page and back.
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator('#loading-screen')).toHaveCount(0);

  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#loading-screen')).toHaveCount(0);
});

test('320px layout has no horizontal overflow on every route', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of routes) {
    await page.goto(route.path, { waitUntil: 'networkidle' });
    await loadWholePage(page);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, `${route.path} overflows at 320px`).toBeLessThanOrEqual(321);
  }
});
