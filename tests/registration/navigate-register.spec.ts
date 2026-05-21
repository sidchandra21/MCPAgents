// spec: specs/eventhub-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Registration Flow Testing', () => {
  test('Navigate to Registration Page', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // Click on Register link to navigate to registration page
    await page.locator('a:has-text("Register")').click();

    // Verify page navigates to registration page
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/register');

    // Verify registration form elements are visible
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
    await expect(page.getByTestId('register-email')).toBeVisible();
    await expect(page.getByTestId('register-password')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Repeat your password' })).toBeVisible();
    await expect(page.getByTestId('register-btn')).toBeVisible();
  });
});
