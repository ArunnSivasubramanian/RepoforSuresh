import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS } from '../testdata/logindata';

test.describe('Login Validation', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.launchurl();
    });

    test('login with valid credentials', async ({ page }) => {
        const { username, password } = USERS.validuser;
        await loginPage.login(username, password); 
    });




})