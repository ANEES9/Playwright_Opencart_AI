/**
 * Test Case: Add Product to Cart
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application and search for a known product
 * 2) Open the product details page and verify the details
 * 3) Set the quantity and click Add to Cart
 * 4) Verify the success message
 * 5) Open the shopping cart and verify the product and quantity
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Add product to cart test @master @regression @web', async ({ homePage, searchResultsPage, productPage, shoppingCartPage }) => {
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

    await test.step('1) Search for the product', async () => {
        await homePage.searchProduct(productName);
        expect(await searchResultsPage.isProductExists(productName)).toBeTruthy();
    });

    await test.step('2) Open the product details page', async () => {
        await searchResultsPage.selectProduct(productName);
        expect(await productPage.isProductPageExists(productName)).toBeTruthy();
        expect(await productPage.getProductPrice()).toBe(totalPrice);
    });

    await test.step('3) Set the quantity and add to cart', async () => {
        await productPage.setQuantity(productQuantity);
        await productPage.addToCart();
    });

    await test.step('4) Verify the success message', async () => {
        expect(await productPage.getConfirmationMsg()).toContain(`Success: You have added ${productName} to your shopping cart!`);
    });

    await test.step('5) Open the cart and verify product and quantity', async () => {
        await homePage.clickShoppingCart();
        expect(await shoppingCartPage.isShoppingCartPageExists()).toBeTruthy();
        expect(await shoppingCartPage.isProductInCart(productName)).toBeTruthy();
        expect(await shoppingCartPage.getProductQuantity(productName)).toBe(productQuantity);
    });

    console.log('✅ ✔️ Product added to cart successfully!');
});
