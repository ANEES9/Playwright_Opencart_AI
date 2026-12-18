/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Register and verify the registration page
 * 3) Fill the registration form with unique random data, accept the Privacy Policy and submit
 * 4) Verify the account-created confirmation message
 * 5) Verify the new account is available via My Account navigation
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({ homePage, registrationPage, myAccountPage, page }) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getUniqueEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(),
    };

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
    });

    await test.step('3) Fill and submit the registration form', async () => {
        await registrationPage.completeRegistration(userData);
    });

    await test.step('4) Verify the account-created confirmation', async () => {
        await expect(page).toHaveTitle('Your Account Has Been Created!');
        expect(await registrationPage.getConfirmationMsg()).toBe('Your Account Has Been Created!');
    });

    await test.step('5) Verify the new account is available via My Account', async () => {
        await registrationPage.clickContinueAfterSuccess();
        await expect(page).toHaveURL(/route=account\/account/);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        expect(await myAccountPage.isLogoutLinkExists()).toBeTruthy();
    });

    console.log(`✅ ✔️ User registration completed successfully for ${userData.email}!`);
});
