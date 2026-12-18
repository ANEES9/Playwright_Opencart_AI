import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly headingReturningCustomer: Locator;
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly msgWarning: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingReturningCustomer = page.getByRole('heading', { name: 'Returning Customer', level: 2 });
        this.txtEmail = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.txtPassword = page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
        this.msgWarning = page.locator('.alert-danger');
    }

    /**
     * Verifies the login page exists
     * @returns Promise<boolean> - true if the "Returning Customer" heading is displayed
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            await this.headingReturningCustomer.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the E-Mail Address field
     * @param email - Email address to enter
     */
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    /**
     * Fills the Password field
     * @param password - Password to enter
     */
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    /**
     * Clicks the Login button
     */
    async clickLogin(): Promise<void> {
        await this.btnLogin.click();
    }

    /**
     * Gets the warning message shown after a failed login
     * @returns Promise<string> - Warning message text
     */
    async getWarningMsg(): Promise<string> {
        await this.msgWarning.waitFor({ state: 'visible' });
        return (await this.msgWarning.textContent())?.trim() ?? '';
    }

    /**
     * Logs in with the given credentials and waits for the My Account page
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        try {
            await this.setEmail(email);
            await this.setPassword(password);
            await this.clickLogin();
            await this.page.waitForURL(/route=account\/account/);
        } catch (error) {
            console.log(`Error during login: ${error}`);
            throw error;
        }
    }
}
