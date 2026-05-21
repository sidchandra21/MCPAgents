// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Validation & Error Handling', () => {
  test('Login with Empty Email Field', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Leave Email field empty and enter password
    await page.locator('input[placeholder="••••••"]').fill('Letmework21!');

    // Click sign in button without email
    await page.locator('button:has-text("Sign In")').click();

    // Verify error message for empty email and user remains on login page
    await expect(page.getByText('Enter a valid email')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
  });
});
