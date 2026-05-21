// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Validation & Error Handling', () => {
  test('Login with Incorrect Password', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Enter valid email and incorrect password
    await page.locator('input[placeholder="you@email.com"]').fill('sid.chandra21@outlook.com');
    await page.locator('input[placeholder="••••••"]').fill('WrongPassword123!');

    // Click sign in button with incorrect password
    await page.locator('button:has-text("Sign In")').click();

    // Verify user remains on login page after failed authentication
    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');
  });
});
