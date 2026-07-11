import { test } from '@playwright/test';
import dotenv from 'dotenv';

import { LoginPage } from '../../pages/LoginPage.js';
import { HomePage } from '../../pages/HomePage.js';

dotenv.config();

test('Navigate to Form Builder', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    console.log("Opening login page...");

    await loginPage.navigate();

    console.log("Logging in...");

    await loginPage.login(
        process.env.AA_EMAIL,
        process.env.AA_PASSWORD
    );

    console.log("Login clicked.");

    await page.waitForTimeout(5000);

    console.log("Current URL:");
    console.log(await page.url());

    await homePage.openFormBuilder();

    await page.waitForTimeout(5000);

});