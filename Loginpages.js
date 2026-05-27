const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {

        this.page = page;

        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('#login-button');
    }

    async gotoLoginPage() {

        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(user, pass) {

        await this.username.fill("standard_user");
        await this.password.fill("secret_sauce");
        await this.loginBtn.click();
    }
}

module.exports = LoginPage;