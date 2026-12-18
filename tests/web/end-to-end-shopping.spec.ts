/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @regression @end-to-end @web
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer with unique random data and verify registration
 * 3) Log out
 * 4) Log in again with the new credentials and verify authentication
 * 5) Search for a known product and open its details page
 * 6) Add the product to the cart
 * 7) Open the shopping cart and verify product, quantity, price and total
 * 8) Verify the journey finished without page errors
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow test @master @regression @end-to-end @web', async ({
    page, homePage, registrationPage, myAccountPage, logoutPage, loginPage,
    searchResultsPage, productPage, shoppingCartPage,
}) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getUniqueEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(),
    };
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

    // Record any uncaught JavaScript errors on the page during the journey
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Register a new customer and verify registration', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();

        await registrationPage.completeRegistration(userData);
        expect(await registrationPage.getConfirmationMsg()).toBe('Your Account Has Been Created!');
    });

    await test.step('3) Log out', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step('4) Log in again with the new credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();

        await loginPage.login(userData.email, userData.password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        expect(await myAccountPage.isLogoutLinkExists()).toBeTruthy();
    });

    await test.step('5) Search for the product and open its details page', async () => {
        await homePage.searchProduct(productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchResultsPage.isProductExists(productName)).toBeTruthy();

        await searchResultsPage.selectProduct(productName);
        expect(await productPage.isProductPageExists(productName)).toBeTruthy();
        expect(await productPage.getProductPrice()).toBe(totalPrice);
    });

    await test.step('6) Add the product to the cart', async () => {
        await productPage.setQuantity(productQuantity);
        await productPage.addToCart();
        expect(await productPage.getConfirmationMsg()).toContain(`Success: You have added ${productName} to your shopping cart!`);
    });

    await test.step('7) Open the shopping cart and verify its contents', async () => {
        await homePage.clickShoppingCart();
        expect(await shoppingCartPage.isShoppingCartPageExists()).toBeTruthy();

        // Correct product
        expect(await shoppingCartPage.isProductInCart(productName)).toBeTruthy();

        // Quantity
        expect(await shoppingCartPage.getProductQuantity(productName)).toBe(productQuantity);

        // Unit price
        const unitPrice = await shoppingCartPage.getProductUnitPrice(productName);
        expect(unitPrice).toBe(totalPrice);

        // Cart total = unit price x quantity
        const cartTotal = await shoppingCartPage.getCartTotal();
        expect(cartTotal).toBe(totalPrice);
        expect(Helper.convertPriceToNumber(cartTotal))
            .toBe(Helper.convertPriceToNumber(unitPrice) * Number(productQuantity));
    });

    await test.step('8) Verify the journey finished without errors', async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log(`✅ ✔️ End-to-end shopping flow completed successfully for ${userData.email}!`);
});
