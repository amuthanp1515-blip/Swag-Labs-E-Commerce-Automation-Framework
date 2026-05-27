const { expect } = require('@playwright/test');

class ProductsPage {

    constructor(page) {

        this.page = page;

        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async addProduct(productName) {

        await this.page.locator(
            `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button`
        ).click();
    }

    async verifyCartCount(expectedCount) {

        await expect(this.cartBadge).toHaveText(expectedCount);
    }

    async openCart() {

        await this.cartIcon.click();
    }
}

module.exports = ProductsPage;