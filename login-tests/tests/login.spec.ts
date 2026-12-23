import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';
import { requireEnv } from '../utils/env';

test.describe('Login', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('success with valid credentials', async ({ page }) => {
        await loginPage.login(requireEnv('TEST_USERNAME'), requireEnv('TEST_PASSWORD'));
        
        await expect(loginPage.title).toBe('Swag Labs');
    });

    test('failure with invalid credentials', async() => {
        await loginPage.login(requireEnv("TEST_USERNAME"), "wrong-password");
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });
});