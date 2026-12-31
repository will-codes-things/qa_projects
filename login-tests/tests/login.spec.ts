import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';
import { requireEnv } from '../utils/env';

test.describe('Login', { tag: '@smoke' }, () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('success with valid credentials', async ({ page }) => {
        await expect(loginPage.title).toHaveText('Swag Labs');
        await loginPage.login(requireEnv('TEST_USERNAME'), requireEnv('TEST_PASSWORD'));
        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('failure with invalid credentials', async() => {
        await loginPage.login(requireEnv("TEST_USERNAME"), "wrong-password");
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });
});