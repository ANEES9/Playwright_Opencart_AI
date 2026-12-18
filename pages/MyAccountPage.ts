import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly headingMyAccount: Locator;
    private readonly lnkLogout: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingMyAccount = page.getByRole('heading', { name: 'My Account', level: 2 });
        this.lnkLogout = page.getByRole('link', { name: 'Logout' }).filter({ visible: true }).first();
    }

    /**
     * Verifies the My Account page exists
     * @returns Promise<boolean> - true if the "My Account" heading is displayed
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.headingMyAccount.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies the Logout link is available (customer is authenticated)
     * @returns Promise<boolean> - true if a visible Logout link is present
     */
    async isLogoutLinkExists(): Promise<boolean> {
        try {
            await this.lnkLogout.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking Logout link: ${error}`);
            return false;
        }
    }
}
