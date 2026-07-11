import { expect } from "@playwright/test";

export class FormPage {

    constructor(page) {

        this.page = page;

        // ---------- Palette ----------

        this.row = page.locator('button[name="item-button"]').filter({
            hasText: "Row"
        });

        this.textBox = page.locator('button[name="item-button"]').filter({
            hasText: "Text Box"
        });

        // ---------- Canvas ----------

        this.canvas = page.locator(".formcanvas__leftpane");

        // ---------- Properties ----------

        this.label = page.getByRole("textbox", {
            name: "Label"
        });

        this.minLength = page.getByRole("textbox", {
            name: "Min"
        });

        this.maxLength = page.getByRole("textbox", {
            name: "Max"
        });

        this.hintText = page.locator('textarea[name="hintText"]');

        this.tooltip = page.locator('textarea[name="toolTip"]');

        this.defaultValue = page.locator('textarea[name="defaultValue"]');

        // ---------- Save ----------

        this.saveButton = page.getByRole("button", {
            name: /save/i
        });

        // ---------- Rules ----------

        this.rulesTab = page.getByRole("tab").nth(1);

    }

    async waitForBuilder() {

        await this.page.waitForLoadState("networkidle");

        await this.page.waitForTimeout(3000);

    }

    async dragRow() {

        const row = await this.row.boundingBox();

        const canvas = await this.canvas.boundingBox();

        await this.page.mouse.move(
            row.x + row.width / 2,
            row.y + row.height / 2
        );

        await this.page.mouse.down();

        await this.page.mouse.move(
            canvas.x + 200,
            canvas.y + 80,
            {
                steps: 30
            }
        );

        await this.page.mouse.up();

        await this.page.waitForTimeout(1500);

    }

    async dragTextbox() {

        const textbox = await this.textBox.boundingBox();

        const canvas = await this.canvas.boundingBox();

        await this.page.mouse.move(
            textbox.x + textbox.width / 2,
            textbox.y + textbox.height / 2
        );

        await this.page.mouse.down();

        await this.page.mouse.move(
            canvas.x + 170,
            canvas.y + 120,
            {
                steps: 30
            }
        );

        await this.page.mouse.up();

        await this.page.waitForTimeout(1200);

    }

    async configureFirstTextbox(data) {

        await this.page.getByLabel(data.oldLabel).click();

        await this.label.fill(data.label);

        await this.minLength.fill(data.min);

        await this.maxLength.fill(data.max);

        await this.hintText.fill(data.hint);

        await this.tooltip.fill(data.tooltip);

        await this.defaultValue.fill(data.defaultValue);

    }

    async configureSecondTextbox(data) {

        await this.page.getByLabel(data.oldLabel).click();

        await this.label.fill(data.label);

        await this.minLength.fill(data.min);

        await this.maxLength.fill(data.max);

        await this.hintText.fill(data.hint);

        await this.tooltip.fill(data.tooltip);

        await this.defaultValue.fill(data.defaultValue);

    }

    async saveForm() {

        await expect(this.saveButton).toBeVisible();

        await this.saveButton.click();

        await this.page.waitForTimeout(3000);

    }

    async openRules() {

        await this.rulesTab.click();

        await this.page.waitForTimeout(2000);

    }

}