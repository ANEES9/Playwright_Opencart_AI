import { Page, Locator } from '@playwright/test';

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly headingRegisterAccount: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly msgConfirmation: Locator;
    private readonly btnContinueAfterSuccess: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingRegisterAccount = page.getByRole('heading', { name: 'Register Account', level: 1 });
        this.txtFirstName = page.getByRole('textbox', { name: '* First Name' });
        this.txtLastName = page.getByRole('textbox', { name: '* Last Name' });
        this.txtEmail = page.getByRole('textbox', { name: '* E-Mail' });
        this.txtTelephone = page.getByRole('textbox', { name: '* Telephone' });
        this.txtPassword = page.getByRole('textbox', { name: '* Password', exact: true });
        this.txtConfirmPassword = page.getByRole('textbox', { name: '* Password Confirm' });
        this.chkPrivacyPolicy = page.locator('input[name="agree"]'); // checkbox has no accessible name
        this.btnContinue = page.getByRole('button', { name: 'Continue' });
        this.msgConfirmation = page.getByRole('heading', { level: 1 });
        this.btnContinueAfterSuccess = page.locator('#content').getByRole('link', { name: 'Continue' });
    }

    /**
     * Verifies the registration page exists
     * @returns Promise<boolean> - true if the "Register Account" heading is displayed
     */
    async isRegistrationPageExists(): Promise<boolean> {
        try {
            await this.headingRegisterAccount.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the First Name field
     * @param firstName - First name to enter
     */
    async setFirstName(firstName: string): Promise<void> {
        await this.txtFirstName.fill(firstName);
    }

    /**
     * Fills the Last Name field
     * @param lastName - Last name to enter
     */
    async setLastName(lastName: string): Promise<void> {
        await this.txtLastName.fill(lastName);
    }

    /**
     * Fills the E-Mail field
     * @param email - Email address to enter
     */
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    /**
     * Fills the Telephone field
     * @param telephone - Telephone number to enter
     */
    async setTelephone(telephone: string): Promise<void> {
        await this.txtTelephone.fill(telephone);
    }

    /**
     * Fills the Password field
     * @param password - Password to enter
     */
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    /**
     * Fills the Password Confirm field
     * @param password - Password to confirm
     */
    async setConfirmPassword(password: string): Promise<void> {
        await this.txtConfirmPassword.fill(password);
    }

    /**
     * Checks the Privacy Policy agreement checkbox
     */
    async setPrivacyPolicy(): Promise<void> {
        await this.chkPrivacyPolicy.check();
    }

    /**
     * Clicks the Continue button to submit the registration form
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }

    /**
     * Fills and submits the complete registration form
     * @param userData - Customer details used for registration
     */
    async completeRegistration(userData: {
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
    }): Promise<void> {
        try {
            await this.setFirstName(userData.firstName);
            await this.setLastName(userData.lastName);
            await this.setEmail(userData.email);
            await this.setTelephone(userData.telephone);
            await this.setPassword(userData.password);
            await this.setConfirmPassword(userData.password);
            await this.setPrivacyPolicy();
            await this.clickContinue();
            await this.page.waitForURL(/route=account\/success/);
        } catch (error) {
            console.log(`Error completing registration: ${error}`);
            throw error;
        }
    }

    /**
     * Gets the confirmation heading shown after registration
     * @returns Promise<string> - The confirmation message text
     */
    async getConfirmationMsg(): Promise<string> {
        return (await this.msgConfirmation.textContent())?.trim() ?? '';
    }

    /**
     * Clicks the Continue link on the account-created page
     */
    async clickContinueAfterSuccess(): Promise<void> {
        await this.btnContinueAfterSuccess.click();
    }
}
