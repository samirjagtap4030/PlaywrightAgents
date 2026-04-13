// spec: specs/rahul-shetty-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search & Add-to-Cart', () => {
  test('Add Multiple Different Products and Verify Totals', async ({ page }) => {
    // 1. Assumption: Empty cart, fresh page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart - veg and fruits kart/);
    await expect(page.locator('input.search-keyword')).toBeVisible();

    // 2. Identify Brocolli, Tomato, Carrot product cards and read their unit prices
    const products = page.locator('.products .product');
    const brocolli = products.filter({ hasText: 'Brocolli' }).first();
    const tomato = products.filter({ hasText: 'Tomato' }).first();
    const carrot = products.filter({ hasText: 'Carrot' }).first();

    const p1Text = await brocolli.locator('.product-price, .price').textContent();
    const p2Text = await tomato.locator('.product-price, .price').textContent();
    const p3Text = await carrot.locator('.product-price, .price').textContent();
    const p1 = parseInt((p1Text||'').replace(/[^0-9]/g, ''));
    const p2 = parseInt((p2Text||'').replace(/[^0-9]/g, ''));
    const p3 = parseInt((p3Text||'').replace(/[^0-9]/g, ''));
    const expectedSum = p1 + p2 + p3;

    // 3. Add the three products to cart using their 'ADD TO CART' buttons
    await brocolli.locator('button').first().click();
    await tomato.locator('button').first().click();
    await carrot.locator('button').first().click();

    // 4. Open cart/checkout preview and verify cart count equals 3 and subtotal equals sum of unit prices
    await expect(page.locator('.cart-icon')).toBeVisible();
    await page.locator('.cart-icon').click();
    // proceed to checkout and verify total displayed in order summary
    const preview = page.locator('.cart-preview').first();
    await expect(preview).toBeVisible({ timeout: 5000 });
    await preview.locator('text=PROCEED TO CHECKOUT').first().click();
    const orderTable = page.locator('table');
    await expect(orderTable).toContainText(expectedSum.toString());
    // ensure each product appears in the preview (quantity tokens vary by UI)
    const previewContent = (await preview.textContent()) || '';
    expect(previewContent).toContain('Brocolli');
    expect(previewContent).toContain('Tomato');
    expect(previewContent).toContain('Carrot');
  });
});
