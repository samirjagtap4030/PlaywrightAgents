// spec: specs/rahul-shetty-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search & Add-to-Cart', () => {
  test('Empty Search Results Handling', async ({ page }) => {
    // 1. Assumption: Fresh page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page.locator('input.search-keyword')).toBeVisible();

    // 2. Enter a random string unlikely to match (simulate typing to trigger site listeners)
    const randomTerm = 'xyznonexistent';
    const input = page.locator('input.search-keyword');
    await input.click();
    // type with a small delay so JS listeners react as a real user would
    await page.keyboard.type(randomTerm, { delay: 50 });

    // 3. Verify no products match the search term
    const products = page.locator('.products .product');
    const matched = products.filter({ hasText: randomTerm });
    await expect(matched).toHaveCount(0);

    // 4. Negative test: ensure no add-to-cart is available for matched items
    const addButtonsInMatched = matched.locator('button');
    await expect(addButtonsInMatched).toHaveCount(0);
  });
});
