// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Happy Path Scenarios', () => {
  test('Successful Login with Valid Credentials', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Verify Sign in to EventHub heading is visible
    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();

    // Enter valid email address
    await page.locator('input[placeholder="you@email.com"]').fill('sid.chandra21@outlook.com');
    await expect(page.locator('input[placeholder="you@email.com"]')).toHaveValue('sid.chandra21@outlook.com');

    // Enter valid password
    await page.locator('input[placeholder="••••••"]').fill('Letmework21!');

    // Click sign in button to submit credentials
    await page.locator('button:has-text("Sign In")').click();

    // Verify successful login by checking if user is redirected to home page
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
    await expect(page.getByRole('heading', { name: 'Discover & Book Amazing Events' })).toBeVisible();
  });
});
