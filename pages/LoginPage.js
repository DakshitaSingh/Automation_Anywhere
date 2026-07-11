import { expect } from "@playwright/test";

export class LoginPage {

    constructor(page) {

        this.page = page;

        this.email = 'input[name="username"]';

        this.password = 'input[name="password"]';

        this.loginButton = 'button[name="submitLogin"]';

    }

    async open() {

        await this.page.goto("https://community.cloud.automationanywhere.digital");

    }

    async login(email, password) {

        await this.page.fill(this.email, email);

        await this.page.fill(this.password, password);

        await this.page.click(this.loginButton);

        await this.page.waitForURL("**/#/**");

    }

}