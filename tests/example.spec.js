import { test, expect } from '@playwright/test';

test.describe('SwiftTranslator Singlish to Sinhala Tests', () => {

  test('Pos_Fun_0001 - Convert simple sentence correctly', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    // Singlish input box (textarea)
    const inputBox = page.locator('textarea').first();

    await inputBox.fill('mama gedhara yanavaa');

    // Sinhala output area (usually second textarea or output div)
    const outputBox = page.locator('textarea').nth(1);

    await expect(outputBox).toContainText('මම');
  });

  test('Pos_Fun_0002 - Convert question sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('textarea').first();
    const outputBox = page.locator('textarea').nth(1);

    await inputBox.fill('oyaata kohomadha?');

    await expect(outputBox).toContainText('ඔයාට');
  });

  test('Neg_Fun_0001 - Incorrect spacing input robustness', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('textarea').first();
    const outputBox = page.locator('textarea').nth(1);

    await inputBox.fill('mamage dharayanavaa');

    // Expect output to be imperfect / partially incorrect
    await expect(outputBox).not.toBeEmpty();
  });

  test('Pos_UI_0001 - Real-time output updates while typing', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('textarea').first();
    const outputBox = page.locator('textarea').nth(1);

    await inputBox.type('mama');

    await expect(outputBox).toContainText('මම');
  });

});


















// // @ts-check
// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
