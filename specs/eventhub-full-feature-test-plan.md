# EventHub Full Feature Test Plan

## Application Overview

End-to-end test plan for EventHub covering authenticated flows and app features beyond login, using the existing valid credentials. Includes home dashboard, event browsing, booking, booking management, admin event management, registration, navigation, and logout protection.

## Test Scenarios

### 1. EventHub Feature Coverage

**Seed:** `tests/seed.spec.ts`

#### 1.1. Authenticated Home Dashboard

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Navigate to https://eventhub.rahulshettyacademy.com/login and sign in with valid credentials.
    - expect: The user is redirected to https://eventhub.rahulshettyacademy.com/
    - expect: Heading 'Discover & Book Amazing Events' is visible
    - expect: Navigation links Home, Events, My Bookings, and API Docs are visible
    - expect: The logged-in user email and Logout button are displayed

#### 1.2. Browse Upcoming Events

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Navigate to the Events page from the main menu.
    - expect: The Events page loads with heading 'Upcoming Events'
    - expect: At least three event cards are visible
    - expect: Each card shows title, category, city, date, price, available seats, and a 'Book Now' link

#### 1.3. View Event Details and Booking Controls

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Open an event detail page by clicking an event title or book link.
    - expect: Event detail page heading matches the selected event
    - expect: Date, time, venue, city, available seats, price per ticket, and description are visible
    - expect: Quantity selector with '+' and '-' buttons appears
    - expect: The 'Confirm Booking' button is enabled

#### 1.4. Complete the Ticket Booking Flow

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. On an event detail page, increase the ticket quantity and click 'Confirm Booking'.
    - expect: A booking confirmation appears or the user is redirected to the My Bookings page
    - expect: The booked event appears in My Bookings with correct event title, date, ticket quantity, and price
    - expect: Available seats for the event are updated appropriately if visible

#### 1.5. Review and Manage My Bookings

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Navigate to My Bookings from the main menu.
    - expect: The My Bookings page loads with a bookings list or table
    - expect: Each booking row includes event title, date, ticket quantity, total price, and action buttons
    - expect: The 'View Details' button opens booking details for a reservation
    - expect: The 'Cancel Booking' button removes a booking and updates the list

#### 1.6. Admin Event Management and Event Creation

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Open the Admin section from the main menu and review the Manage Events page.
    - expect: The Admin page heading shows '+ New Event' or similar management label
    - expect: Existing events are listed with title, category, city, date, price, seats, and status
    - expect: The Add Event form contains fields for Event title, description, category, city, venue, date/time, price, seats, and image URL
  2. Attempt to create a new event with missing required fields and verify validation.
    - expect: Required field errors are shown for missing title, date, price, or seats
    - expect: The event cannot be submitted until required information is complete
  3. Create a valid new event and confirm it appears in the admin event list.
    - expect: The event creation succeeds
    - expect: The new event appears in the event list with the correct details

#### 1.7. Registration Page Validation

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Open the Register page from the login screen or URL.
    - expect: Heading 'Create your account' is visible
    - expect: Registration fields for email, password, and confirm password are present
    - expect: The 'Create Account' button is visible
  2. Enter invalid or mismatched data and submit the form.
    - expect: Appropriate validation messages appear for invalid email, password format, or password mismatch
    - expect: Registration does not proceed with invalid input

#### 1.8. Navigation and External Links Integrity

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Click the top navigation links one by one: Home, Events, My Bookings, API Docs.
    - expect: Home returns to the authenticated dashboard
    - expect: Events loads the event listing
    - expect: My Bookings displays the booking management screen
    - expect: API Docs opens the API documentation external page or external link target
  2. Verify footer links to external resources and documentation.
    - expect: Footer links for RahulShettyAcademy.com and techsmarthire.com navigate to the correct external URLs
    - expect: Footer event and booking links navigate correctly within the app

#### 1.9. Logout and Session Protection

**File:** `specs/eventhub-full-feature-test-plan.md`

**Steps:**
  1. Click the Logout button from any authenticated page.
    - expect: The user is redirected to the login page
    - expect: Protected pages such as /events, /bookings, and /admin/events require login again if accessed after logout
    - expect: The user cannot access admin or booking pages without re-authenticating
