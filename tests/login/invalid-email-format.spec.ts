// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Validation & Error Handling', () => {
  test('Login with Invalid Email Format', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Enter invalid email without @ symbol and password
    await page.locator('input[placeholder="you@email.com"]').fill('invalidemail');
    await page.locator('input[placeholder="••••••"]').fill('Letmework21!');

    // Click sign in button with invalid email
    await page.locator('button:has-text("Sign In")').click();

    // Verify validation error message and user remains on login page
    await expect(page.getByText('Enter a valid email')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
  });
});
