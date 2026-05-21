// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Validation & Error Handling', () => {
  test('Login with Empty Password Field', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Enter email without password
    await page.locator('input[placeholder="you@email.com"]').fill('sid.chandra21@outlook.com');

    // Click sign in button without password
    await page.locator('button:has-text("Sign In")').click();

    // Verify error message for empty password and user remains on login page
    await expect(page.getByText('Password must be at least 6')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
  });
});
