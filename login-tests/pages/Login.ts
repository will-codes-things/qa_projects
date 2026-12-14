import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly title: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitBtn: Locator;

constructor (page: Page) {
    this.page = page;
    this.title = page.getByText('Swag Labs');
    this.usernameInput = page.getByTestId('[data-test="username"]');
    this.passwordInput = page.getByTestId('[data-test="password"]');
    this.submitBtn = page.getByTestId('[data-test="login-button"]');
}

async goto(url: string): Promise<void> {};
}

await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').click();
await page.locator('[data-test="password"]').click();
await page.locator('[data-test="login-button"]').click();