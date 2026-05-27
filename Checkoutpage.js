const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueBtn = page.locator('#continue');
        this.finishBtn = page.locator('#finish');

        this.successMsg = page.locator('.complete-header');
    }

    async enterCheckoutDetails() {

        await this.firstName.fill("Amuthan");
        await this.lastName.fill("Tester");
        await this.postalCode.fill("641001");

        await this.continueBtn.click();
    }

    async finishOrder() {

        await this.finishBtn.click();
    }

    async verifySuccessMessage() {

        await expect(this.successMsg)
            .toHaveText('Thank you for your order!');
    }
}

module.exports = CheckoutPage;