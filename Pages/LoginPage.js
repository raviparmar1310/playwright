const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailTextbox = page.locator('//input[@data-qa="login-email"]');
        this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.locator('//button[@data-qa="login-button"]');
        this.loginHeading = page.locator('text=Login to your account');
    }

    async enterEmail(email) {
        await this.emailTextbox.fill(email);
    }

    async enterPassword(password) {
        await this.passwordTextbox.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async verifyLoginHeading() {
        await expect(this.loginHeading).toBeVisible();
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = LoginPage;