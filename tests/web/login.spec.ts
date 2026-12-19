/**
 * Test Cases: Valid Login Flow, Invalid Login Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Valid Login Steps:
 * 1) Open the application and navigate to My Account -> Login
 * 2) Log in with the configured customer credentials
 * 3) Verify the My Account section and authenticated navigation are shown
 *
 * Invalid Login Steps:
 * 1) Open the application and navigate to My Account -> Login
 * 2) Log in with an invalid email and password
 * 3) Verify the warning message and that the customer is not authenticated
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test.describe('Login Tests', () => {

    test('Valid login test @smoke @master @sanity @regression @web', async ({ page, homePage, loginPage, myAccountPage }) => {
        const { email, password } = Helper.getLoginDetails();

        await test.step('1) Navigate to My Account -> Login', async () => {
            expect(await homePage.isHomePageExists()).toBeTruthy();
            await homePage.clickMyAccount();
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Log in with valid credentials', async () => {
            await loginPage.login(email, password);
        });

        await test.step('3) Verify the customer reaches the My Account section', async () => {
            await expect(page).toHaveURL(/route=account\/account/);
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
            expect(await myAccountPage.isLogoutLinkExists()).toBeTruthy();
        });

        console.log('✅ ✔️ Valid login completed successfully!');
    });

    test('Invalid login test @master @regression @web', async ({ page, homePage, loginPage }) => {
        const invalidEmail = RandomDataUtil.getUniqueEmail();
        const invalidPassword = RandomDataUtil.getPassword();

        await test.step('1) Navigate to My Account -> Login', async () => {
            await homePage.clickMyAccount();
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Submit invalid credentials', async () => {
            await loginPage.setEmail(invalidEmail);
            await loginPage.setPassword(invalidPassword);
            await loginPage.clickLogin();
        });

        await test.step('3) Verify the warning message', async () => {
            expect(await loginPage.getWarningMsg()).toBe('Warning: No match for E-Mail Address and/or Password.');
        });

        await test.step('4) Verify the customer is not authenticated', async () => {
            await expect(page).toHaveURL(/route=account\/login/);
            await homePage.clickMyAccount();
            expect(await homePage.isLoginLinkExists()).toBeTruthy();
            expect(await homePage.isLogoutLinkExists()).toBeFalsy();
        });

        console.log('✅ ✔️ Invalid login rejected as expected!');
    });
});
