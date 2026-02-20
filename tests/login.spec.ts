import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjectpage/LoginPage';
import { HomePage } from '../pageobjectpage/HomePage';

test('Login and visit homepage', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // Navigate to login page
    await loginPage.goto();

    // Perform login
    await loginPage.login('standard_user', 'secret_sauce');

    // Validate user redirected to homepage
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Validate homepage loaded
    await homePage.validateHomePage();

});