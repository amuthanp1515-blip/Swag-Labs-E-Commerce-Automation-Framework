const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {

        this.page = page;

        this.checkoutBtn = page.locator('#checkout');
    }

    async getTotalPrice() {

        const prices = await this.page.locator('.inventory_item_price').allTextContents();

        let total = 0;

        for (let price of prices) {

            total += parseFloat(price.replace('$', ''));
        }

        return total;
    }

    async removeProduct(productName) {

        await this.page.locator(
            `//div[text()='${productName}']/ancestor::div[@class='cart_item']//button`
        ).click();
    }

    async checkout() {

        await this.checkoutBtn.click();
    }
}

module.exports = CartPage;