import { Page, expect } from '@playwright/test';

export class EventsLoginPage {
    page: Page;
    loginUrl: string;
    pagehomeUrl: string;
    pageeventsUrl: string;
    bookingsUrl: string;
    adminEventsUrl: string;
    registerUrl: string;
    validEmail: any;
    validPassword: any;
    eventsUrl: string;
    homeUrl: string;

    constructor(page: Page) {

        this.page = page;
        this.loginUrl = 'https://eventhub.rahulshettyacademy.com/login';
        this.pagehomeUrl = 'https://eventhub.rahulshettyacademy.com/';
        this.pageeventsUrl = 'https://eventhub.rahulshettyacademy.com/events';
        this.bookingsUrl = 'https://eventhub.rahulshettyacademy.com/bookings';
        this.adminEventsUrl = 'https://eventhub.rahulshettyacademy.com/admin/events';
        this.registerUrl = 'https://eventhub.rahulshettyacademy.com/register';
        this.validEmail = process.env.USER_EMAIL;
        this.validPassword = process.env.USER_PASSWORD;
        this.eventsUrl = 'https://eventhub.rahulshettyacademy.com/events';
        this.homeUrl = 'https://eventhub.rahulshettyacademy.com/';
    }
    async navigateToLoginPage(email?: string, password?: string) {
        const user = email ?? this.validEmail;
        const pass = password ?? this.validPassword;
        await this.page.goto(this.loginUrl);
        await expect(this.page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
        await this.page.getByRole('textbox', { name: 'Email' }).fill(user);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(pass);
        await this.page.getByRole('button', { name: 'Sign In' }).click();
    }

}