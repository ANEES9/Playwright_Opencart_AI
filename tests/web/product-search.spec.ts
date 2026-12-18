/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Search for a known product from the header search field
 * 3) Verify the search results page is displayed
 * 4) Verify the expected product appears and the product names match the search
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product search test @master @sanity @regression @web', async ({ page, homePage, searchResultsPage }) => {
    const { productName } = Helper.getProductDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Search for the product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('3) Verify the search results page is displayed', async () => {
        await expect(page).toHaveURL(new RegExp(`route=product/search&search=${productName}`));
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    });

    await test.step('4) Verify the expected product is listed with a matching name', async () => {
        expect(await searchResultsPage.isProductExists(productName)).toBeTruthy();

        const productNames = await searchResultsPage.getProductNames();
        expect(productNames).toContain(productName);
        productNames.forEach((name) => expect(name).toContain(productName));
    });

    console.log('✅ ✔️ Product search completed successfully!');
});
