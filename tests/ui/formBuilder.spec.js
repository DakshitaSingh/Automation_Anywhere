import { test, expect } from "@playwright/test";
import data from "../../fixtures/testData.json" assert { type: "json" };

import { LoginPage } from "../../pages/LoginPage.js";
import { HomePage } from "../../pages/HomePage.js";
import { FormPage } from "../../pages/FormPage.js";
import { RulesPage } from "../../pages/RulesPage.js";

test.describe("Automation Anywhere - Form Builder", () => {

    test("Use Case 1 - Create Form and Configure Rules", async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const formPage = new FormPage(page);
        const rulesPage = new RulesPage(page);

        // ---------------- Login ----------------

        await loginPage.open();

        await loginPage.login(
            data.login.email,
            data.login.password
        );

        // ---------------- Open Form Builder ----------------

        const formName = `AssignmentForm_${Date.now()}`;

        await homePage.openFormBuilder(formName);

        // ---------------- Builder ----------------

        await formPage.waitForBuilder();

        // ---------------- Drag Controls ----------------

        await formPage.dragRow();

        await formPage.dragTextbox();

        await formPage.dragTextbox();

        // ---------------- First Textbox ----------------

        await formPage.configureFirstTextbox({

            oldLabel: "TextBox0",

            label: "Name",

            min: "2",

            max: "30",

            hint: "Enter your name",

            tooltip: "Name field",

            defaultValue: "Dakshita"

        });

        // ---------------- Second Textbox ----------------

        await formPage.configureSecondTextbox({

            oldLabel: "TextBox1",

            label: "Email",

            min: "5",

            max: "50",

            hint: "Enter your email",

            tooltip: "Email field",

            defaultValue: "dakshita@gmail.com"

        });

        // ---------------- Save Form ----------------

        await formPage.saveForm();

        // ---------------- Rules ----------------

        await formPage.openRules();

        // ---------------- Assertions ----------------

        await rulesPage.verifyRuleButtonVisible();

        // ---------------- Rule 1 ----------------

        await rulesPage.createRule1();

        await rulesPage.addFirstCondition();

        await rulesPage.addSecondCondition();

        await rulesPage.addAction();

        // ---------------- Rule 2 ----------------

        await rulesPage.createRule2();

        // ---------------- Rule 3 ----------------

        await rulesPage.createRule3();

        // ---------------- Final Assertions ----------------

        await rulesPage.verifyRulesCount();

        await rulesPage.verifyExpandedRules();

        await rulesPage.verifyEditButtons();

    });

});