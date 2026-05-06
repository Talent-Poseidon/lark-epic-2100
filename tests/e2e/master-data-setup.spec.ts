import { test, expect } from '@playwright/test';

test.describe('Master Data Setup', () => {
  test.beforeEach(async ({ page }) => {
    const title = test.info().title;
    console.log(`[Test: ${title}] Navigating to /master-data-setup...`);

    const response = await page.goto('/master-data-setup');
    console.log(`[Test: ${title}] Status: ${response?.status()} | URL: ${page.url()}`);

    await expect(page).toHaveURL(/\/master-data-setup/);
  });

  test('Submit Kamus by Template', async ({ page }) => {
    const title = test.info().title;

    await expect(page.getByTestId('submit-kamus-btn')).toBeVisible();
    await page.getByTestId('submit-kamus-btn').click();

    await expect(page.getByTestId('kamus-submitted-alert')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('kamus-submitted-alert')).toContainText('Kamus has been submitted successfully');
    console.log(`[Test: ${title}] Kamus submitted successfully`);
  });

  test('Submit Standar', async ({ page }) => {
    const title = test.info().title;

    await expect(page.getByTestId('submit-standar-btn')).toBeVisible();
    await page.getByTestId('submit-standar-btn').click();

    await expect(page.getByTestId('standar-submitted-alert')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('standar-submitted-alert')).toContainText('Standar has been submitted successfully');
    console.log(`[Test: ${title}] Standar submitted successfully`);
  });

  test('Submit Scenario', async ({ page }) => {
    const title = test.info().title;

    await expect(page.getByTestId('submit-scenario-btn')).toBeVisible();
    await page.getByTestId('submit-scenario-btn').click();

    await expect(page.getByTestId('scenario-submitted-alert')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('scenario-submitted-alert')).toContainText('Scenario has been submitted successfully');
    console.log(`[Test: ${title}] Scenario submitted successfully`);
  });
});
