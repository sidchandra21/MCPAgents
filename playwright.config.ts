// @ts-check
import { defineConfig, devices } from '@playwright/test';

// 1. Use require() instead of import to match the rest of the file
import dotenv from 'dotenv';
import path from 'path';

// 2. Load the .env file explicitly
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: './tests',
  retries : 2,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless : false,
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  /* Configure projects for major browsers */
  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
}

module.exports = config;