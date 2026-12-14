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
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitBtn = page.getByRole('button', { name: 'Login' });
}

async goto(): Promise<void> {
   await this.page.goto('/');
}
}