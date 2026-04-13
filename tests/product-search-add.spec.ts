// spec: specs/rahul-shetty-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search & Add-to-Cart', () => {
  test('Search Exact Product and Add to Cart', async ({ page }) => {
    // 1. Assumption: Fresh session, empty cart, site loaded at '/'
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart - veg and fruits kart/);
    await expect(page.locator('input.search-keyword')).toBeVisible();

    // 2. Type 'Brocolli' into the search input and submit or wait for results
    await page.locator('input.search-keyword').fill('Brocolli');
    const products = page.locator('.products .product');
    const brocolli = products.filter({ hasText: 'Brocolli' }).first();
    await expect(brocolli).toBeVisible();

    // 3. Click 'ADD TO CART' on the Brocolli product
    await brocolli.locator('button').first().click();
    await expect(brocolli.locator('text=ADD TO CART')).not.toBeVisible();

    // 4. Open cart/checkout preview and verify the Brocolli item is listed with correct name and quantity 1
    await page.locator('.cart-icon, .cart').first().click();
    const cartPreview = page.locator('.cart-preview, .cart').first();
    await expect(cartPreview).toContainText('Brocolli');
    // the cart preview shows quantities as '1 No.' per current UI
    await expect(cartPreview).toContainText('1 No.');
  });
});
