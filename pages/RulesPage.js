import { expect } from "@playwright/test";

export class RulesPage {

    constructor(page) {

        this.page = page;

        // ---------- Buttons ----------

        this.addRuleButton = page.getByRole("button", {
            name: "Add rule"
        });

        this.addConditionButton = page.getByRole("button", {
            name: "Add condition"
        });

        this.addActionButton = page.getByRole("button", {
            name: "Add action"
        });

        // ---------- Rule ----------

        this.ruleCards = page.locator(".rule-card");

        this.ruleMenu = page.getByRole("button", {
            name: "More"
        });

        this.addRuleBelow = page.getByRole("button", {
            name: /Add rule below/i
        });

        // ---------- Dropdowns ----------

        this.elementDropdown =
            page.locator(".rio-select-input-query").first();

        this.conditionDropdown =
            page.locator(".rio-select-input-query").nth(1);

        this.actionDropdown =
            page.locator(".rio-select-input-query").nth(2);

        this.targetDropdown =
            page.getByRole("textbox", {
                name: "Select element"
            });

        this.valueTextbox =
            page.locator("input").last();

        this.andRadio =
            page.getByRole("radio", {
                name: "AND"
            });

        this.orRadio =
            page.getByRole("radio", {
                name: "OR"
            });

    }

    // ----------------------------

    async createRule1() {

        await expect(this.addRuleButton).toBeVisible();

        await this.addRuleButton.click();

    }

    async addFirstCondition() {

        await this.addConditionButton.click();

        await this.elementDropdown.click();

        await this.page.getByText("Name").click();

        await this.conditionDropdown.click();

        await this.page.getByText("Is Not Empty").click();

    }

    async addSecondCondition() {

        await this.addConditionButton.click();

        await this.andRadio.check();

        await this.elementDropdown.click();

        await this.page.getByText("Email").click();

        await this.conditionDropdown.click();

        await this.page.getByText("Contains").click();

        await this.valueTextbox.fill("@");

    }

    async addAction() {

        await this.addActionButton.click();

        await this.actionDropdown.click();

        await this.page.getByText("Set Value").click();

        await this.targetDropdown.click();

        await this.page.getByText("Email").click();

    }

    async createRule2() {

        await this.ruleMenu.first().click();

        await this.addRuleBelow.click();

    }

    async createRule3() {

        await this.ruleMenu.nth(1).click();

        await this.addRuleBelow.click();

    }

    // ---------------- Assertions ----------------

    async verifyRuleButtonVisible() {

        await expect(this.addRuleButton).toBeVisible();

    }

    async verifyRulesCount() {

        await expect(this.ruleCards).toHaveCount(3);

    }

    async verifyExpandedRules() {

        await expect(this.ruleCards.first()).toBeVisible();

    }

    async verifyEditButtons() {

        await expect(
            this.page.getByRole("button", {
                name: /Edit/i
            }).first()
        ).toBeVisible();

    }

}