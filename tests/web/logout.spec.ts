/**
 * Test Case: Logout Flow
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application and log in with the configured customer credentials
 * 2) Click Logout from the My Account menu
 * 3) Verify the logout confirmation page and click Continue
 * 4) Verify the redirect to the home page and that account options are no longer available
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Logout test @smoke @master @regression @web', async ({ page, homePage, loginPage, myAccountPage, logoutPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Log in with valid credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Click Logout', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogout();
    });

    await test.step('3) Verify the logout confirmation page and click Continue', async () => {
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step('4) Verify redirect to home page and account options are gone', async () => {
        await expect(page).toHaveURL(/route=common\/home/);
        expect(await homePage.isHomePageExists()).toBeTruthy();

        await homePage.clickMyAccount();
        expect(await homePage.isLoginLinkExists()).toBeTruthy();
        expect(await homePage.isLogoutLinkExists()).toBeFalsy();
    });

    console.log('✅ ✔️ Logout completed successfully!');
});
