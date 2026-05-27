const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/Loginpages');
const ProductsPage = require('../pages/ProductPage');
const CartPage = require('../pages/Cartpage');
const CheckoutPage = require('../pages/Checkoutpage');

test('Swag Labs End-to-End Flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.gotoLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Products
    await productsPage.addProduct('Sauce Labs Backpack');
    await productsPage.addProduct('Sauce Labs Bike Light');

    // Verify Cart Count
    await productsPage.verifyCartCount('2');

    // Open Cart
    await productsPage.openCart();

    // Verify Total Price
    const totalPrice = await cartPage.getTotalPrice();

    expect(totalPrice).toBeGreaterThan(0);

    // Remove One Product
    await cartPage.removeProduct('Sauce Labs Bike Light');

    // Checkout
    await cartPage.checkout();

    // Enter Checkout Details
    await checkoutPage.enterCheckoutDetails();

    // Finish Order
    await checkoutPage.finishOrder();

    // Verify Success Message
    await checkoutPage.verifySuccessMessage();
});