import { expect } from "@playwright/test";

export class HomePage {

    constructor(page) {

        this.page = page;

        this.automationButton = page.locator('a[name="automations"]');

        this.createButton = page.locator('button[name="createOptions"]').first();

        this.formButton = page.getByRole('button', {
            name: 'Form…'
        });

        // Form creation dialog
        this.formName = page.getByRole('textbox', { name: 'Name' });

        this.createAndEdit = page.getByRole('button', {
            name: 'Create & edit'
        });

    }

    async openFormBuilder(formName) {

        await expect(this.automationButton).toBeVisible();
        await this.automationButton.click();

        await expect(this.createButton).toBeVisible();
        await this.createButton.click();

        await expect(this.formButton).toBeVisible();
        await this.formButton.click();

        // Create Form dialog
        await expect(this.formName).toBeVisible();
        await this.formName.fill(formName);

        await this.createAndEdit.click();

    }

}