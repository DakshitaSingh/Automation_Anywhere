import { test } from "@playwright/test";
import data from "../../fixtures/testData.json" assert { type: "json" };

import { LoginPage } from "../../pages/LoginPage.js";
import { HomePage } from "../../pages/HomePage.js";
import { FormPage } from "../../pages/FormPage.js";

test("UI - Create Form and Drag Controls", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const formPage = new FormPage(page);

    await loginPage.open();

    await loginPage.login(
        data.login.email,
        data.login.password
    );

    await homePage.openFormBuilder(`AssignmentForm_${Date.now()}`);

    await formPage.waitForBuilder();

    await formPage.dragRow();

    await formPage.dragTextbox();

    await formPage.dragTextbox();

});