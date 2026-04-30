import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

/*
Sample Prompt for Agent 

Perform below steps manually first on browser to understand flow 
and grab real locators, and then frame a playwright test as per existing 
framework pageobject standards. create that test file in tests folder
navigate to https://rahulshettyacademy.com/loginpagePractise/
enter username as "rahulshettyacademy" and password as "learning"
select checkbox
Click on Sign In button
wait until page is navigated to
https://rahulshettyacademy.com/angularpractice/shop page
verify if iphone X product is present on the page.
*/