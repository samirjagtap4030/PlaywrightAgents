import { test, expect } from '@playwright/test';

test.describe('Product Search & Add-to-Cart', () => {
  test('Search By Partial Name (fuzzy)', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    
    // Enter partial term 'to'
    await page.locator('input.search-keyword').fill('to');

    const products = page.locator('.products .product');
    
    // FIX 1: Wait for the filter to actually apply by verifying the text of the first result
    await expect(products.nth(0).locator('h4')).toContainText(/to/i);

    // FIX 2: Dynamically capture the names of the filtered products (Tomato & Potato)
    const name1 = await products.nth(0).locator('h4').textContent();
    const name2 = await products.nth(1).locator('h4').textContent();

    // Add the first two visible products to cart
    await products.nth(0).locator('button').click();
    await products.nth(1).locator('button').click();

    // Open cart and verify the items
    await page.locator('.cart-icon').click();
    const cartPreview = page.locator('.cart-preview').first();
    await expect(cartPreview).toBeVisible();

    // FIX 3: Assert using the dynamically captured variables
    await expect(cartPreview).toContainText(name1!.trim());
    await expect(cartPreview).toContainText(name2!.trim());
  });
});