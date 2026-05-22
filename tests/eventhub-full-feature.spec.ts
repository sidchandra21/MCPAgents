// spec: specs/eventhub-full-feature-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect, type Page } from '@playwright/test';
import { EventsLoginPage } from '../pageobject/events-login';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

const navLink = (page: Page, name: string) => page.locator('nav').getByRole('link', { name, exact: true });
const footerLink = (page: Page, name: string) => page.getByRole('contentinfo').getByRole('link', { name, exact: true });
test.describe('EventHub Feature Coverage', () => {
  test('Authenticated Home Dashboard', async ({ page }) => {
    // 1. Navigate to https://eventhub.rahulshettyacademy.com/login and sign in with valid credentials.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await expect(page).toHaveURL(eventsLoginPage.pagehomeUrl);
    await expect(page.getByRole('heading', { name: 'Discover & Book Amazing Events' })).toBeVisible();

    // Verify the authenticated dashboard and navigation controls.
    await expect(navLink(page, 'Home')).toBeVisible();
    await expect(navLink(page, 'Events')).toBeVisible();
    await expect(navLink(page, 'My Bookings')).toBeVisible();
    await expect(navLink(page, 'API Docs')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await expect(page.getByText(eventsLoginPage.validEmail)).toBeVisible();
  });

  test('Browse Upcoming Events', async ({ page }) => {
    // 1. Navigate to the Events page from the main menu.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await navLink(page, 'Events').click();
    await expect(page).toHaveURL(eventsLoginPage.pageeventsUrl);
    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();

    const eventCards = page.locator('article:has(h3)');
    const eventCount = await eventCards.count();
    expect(eventCount).toBeGreaterThanOrEqual(3);

    for (let index = 0; index < Math.min(3, eventCount); index += 1) {
      const card = eventCards.nth(index);
      await expect(card.locator('h3')).toBeVisible();
      await expect(card.locator('a', { hasText: 'Book Now' })).toBeVisible();
      await expect(card).toContainText('$');
      await expect(card).toContainText('seats');
    }
  });

  test('View Event Details and Booking Controls', async ({ page }) => {
    // 1. Open an event detail page by clicking an event title or book link.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await navLink(page, 'Events').click();
    const firstEventCard = page.locator('article').first();
    const eventTitle = await firstEventCard.locator('h3').innerText();
    await firstEventCard.getByRole('link', { name: eventTitle, exact: true }).click();

    await expect(page.getByRole('heading', { name: eventTitle })).toBeVisible();
    await expect(page.getByText('Venue', { exact: true })).toBeVisible();
    await expect(page.getByText('City', { exact: true })).toBeVisible();
    await expect(page.getByText('Available', { exact: true })).toBeVisible();
    await expect(page.getByText('Price per ticket', { exact: true })).toBeVisible();
    await expect(page.getByText('About this event', { exact: true })).toBeVisible();
    await expect(page.locator('button:has-text("+")')).toBeVisible();
    await expect(page.locator('button:has-text("−")')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Confirm Booking' })).toBeVisible();
  });

  test('Complete the Ticket Booking Flow', async ({ page }) => {
    // 1. On an event detail page, increase the ticket quantity and click 'Confirm Booking'.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await navLink(page, 'Events').click();
    const firstEventCard = page.locator('article').first();
    const eventTitle = await firstEventCard.locator('h3').innerText();
    await firstEventCard.getByRole('link', { name: eventTitle, exact: true }).click();

    await expect(page.locator('button:has-text("+")')).toBeVisible();
    await page.locator('button:has-text("+")').click();
    await expect(page.getByRole('button', { name: 'Confirm Booking' })).toBeEnabled();

    await page.locator('input[placeholder="Your full name"]').fill('Test User');
    await page.locator('input[placeholder="you@email.com"]').fill(eventsLoginPage.validEmail);
    await page.locator('input[placeholder="+91 98765 43210"]').fill('9876543210');
    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    await expect(page.getByRole('heading', { name: 'Booking Confirmed! 🎉' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View My Bookings' })).toBeVisible();
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL(eventsLoginPage.bookingsUrl);
    await expect(page.getByRole('heading', { name: 'My Bookings' })).toBeVisible();
    await expect(page.locator('main').getByText(eventTitle, { exact: true }).first()).toBeVisible();
  });

  test('Review and Manage My Bookings', async ({ page }) => {
    // 1. Navigate to My Bookings from the main menu.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await navLink(page, 'My Bookings').click();

    await expect(page).toHaveURL(eventsLoginPage.bookingsUrl);
    await expect(page.getByRole('heading', { name: 'My Bookings' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View Details' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel Booking' }).first()).toBeVisible();

    // Verify booking details opening works for an existing reservation.
    const viewDetailsButton = page.getByRole('button', { name: 'View Details' }).first();
    await viewDetailsButton.click();
    await expect(page).toHaveURL(/bookings\/\d+/);
  });

  test('Admin Event Management and Event Creation', async ({ page }) => {
    // 1. Open the Admin section from the main menu and review the Manage Events page.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await expect(page.getByRole('button', { name: 'Admin' })).toBeVisible();
    await page.locator('a[href="/admin/events"]').first().click();
    await expect(page).toHaveURL(eventsLoginPage.adminEventsUrl);
    await expect(page.getByRole('heading', { name: '+ New Event' })).toBeVisible();

    await expect(page.locator('table')).toBeVisible();
    await expect(page.locator('#event-title-input')).toBeVisible();
    await expect(page.locator('textarea[placeholder="Describe the event…"]')).toBeVisible();
    await expect(page.locator('#category')).toBeVisible();
    await expect(page.locator('#city')).toBeVisible();
    await expect(page.locator('#venue')).toBeVisible();
    await expect(page.locator('[id="event-date-&-time"]')).toBeVisible();
    await expect(page.locator('[id="price-($)"]')).toBeVisible();
    await expect(page.locator('#total-seats')).toBeVisible();
    await expect(page.locator('[id="image-url-(optional)"]')).toBeVisible();

    // 2. Attempt to create a new event with missing required fields and verify validation.
    await page.locator('#event-title-input').fill('Test Event for Playwright');
    await page.locator('#add-event-btn').click();
    await expect(page.locator('#city')).toHaveAttribute('required', '');
    await expect(page.locator('#venue')).toHaveAttribute('required', '');
    await expect(page.locator('[id="event-date-&-time"]')).toHaveAttribute('required', '');
    await expect(page.locator('[id="price-($)"]')).toHaveAttribute('required', '');
    await expect(page.locator('#total-seats')).toHaveAttribute('required', '');

    // 3. Create a valid new event and confirm it appears in the admin event list.
    await page.locator('#city').fill('Test City');
    await page.locator('#venue').fill('Test Venue');
    await page.locator('[id="event-date-&-time"]').fill('2026-12-31T18:00');
    await page.locator('[id="price-($)"]').fill('100');
    await page.locator('#total-seats').fill('100');
    await page.locator('[id="image-url-(optional)"]').fill('https://example.com/image.png');
    await page.locator('#add-event-btn').click();
    await expect(page.locator('main').getByText('Test Event for Playwright', { exact: true }).first()).toBeVisible();
  });

  test('Registration Page Validation', async ({ page }) => {
    // 1. Open the Register page from the login screen or URL.
    const eventsLoginPage = new EventsLoginPage(page);
    await page.goto(eventsLoginPage.registerUrl);
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
    await expect(page.locator('#register-email')).toBeVisible();
    await expect(page.locator('#register-password')).toBeVisible();
    await expect(page.locator('input[placeholder="Repeat your password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create Account' })).toBeVisible();

    // 2. Enter invalid or mismatched data and submit the form.
    await page.locator('#register-email').fill('invalid-email');
    await page.locator('#register-password').fill('weakpass');
    await page.locator('input[placeholder="Repeat your password"]').fill('differentpass');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByText('Enter a valid email')).toBeVisible();
    await expect(page.getByText('Password does not meet the requirements below')).toBeVisible();
    await expect(page.getByText('Passwords do not match')).toBeVisible();
    await expect(page).toHaveURL(eventsLoginPage.registerUrl);
  });

  test('Navigation and External Links Integrity', async ({ page }) => {
    // 1. Click the top navigation links one by one: Home, Events, My Bookings, API Docs.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await navLink(page, 'Home').click();
    await expect(page).toHaveURL(eventsLoginPage.homeUrl);
    await navLink(page, 'Events').click();
    await expect(page).toHaveURL(eventsLoginPage.eventsUrl);
    await navLink(page, 'My Bookings').click();
    await expect(page).toHaveURL(eventsLoginPage.bookingsUrl);
    await expect(navLink(page, 'API Docs')).toHaveAttribute('href', 'https://api.eventhub.rahulshettyacademy.com/api/docs');

    // 2. Verify footer links to external resources and documentation.
    await page.goto(eventsLoginPage.homeUrl);
    await expect(page.getByRole('link', { name: 'RahulShettyAcademy.com' })).toHaveAttribute('href', 'https://rahulshettyacademy.com');
    await expect(page.locator('footer a[href="https://techsmarthire.com"]').nth(1)).toHaveAttribute('href', 'https://techsmarthire.com');
    await expect(footerLink(page, 'Browse Events')).toHaveAttribute('href', '/events');
    await expect(footerLink(page, 'My Bookings')).toHaveAttribute('href', '/bookings');
  });

  test('Logout and Session Protection', async ({ page }) => {
    // 1. Click the Logout button from any authenticated page.
    const eventsLoginPage = new EventsLoginPage(page);
    await eventsLoginPage.navigateToLoginPage();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page).toHaveURL(eventsLoginPage.loginUrl);

    // Protected pages should require re-authentication.
    await page.goto(eventsLoginPage.eventsUrl);
    await expect(page).toHaveURL(eventsLoginPage.loginUrl);
    await page.goto(eventsLoginPage.bookingsUrl);
    await expect(page).toHaveURL(eventsLoginPage.loginUrl);
    await page.goto(eventsLoginPage.adminEventsUrl);
    await expect(page).toHaveURL(eventsLoginPage.loginUrl);
  });
});
