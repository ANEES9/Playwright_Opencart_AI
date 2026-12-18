import { Page, Locator } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { LoginPage } from './LoginPage';
import { LogoutPage } from './LogoutPage';
import { SearchResultsPage } from './SearchResultsPage';
import { ShoppingCartPage } from './ShoppingCartPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly lnkLogout: Locator;
    private readonly lnkShoppingCart: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        // The dropdown toggle is matched by its title: when logged in, the dropdown also contains a "My Account" link
        this.lnkMyAccount = page.locator('#top-links').getByTitle('My Account');
        this.lnkRegister = page.locator('#top-links').getByRole('link', { name: 'Register' });
        this.lnkLogin = page.locator('#top-links').getByRole('link', { name: 'Login' });
        this.lnkLogout = page.locator('#top-links').getByRole('link', { name: 'Logout' });
        this.lnkShoppingCart = page.locator('#top-links').getByTitle('Shopping Cart');
        this.txtSearch = page.getByRole('textbox', { name: 'Search' });
        this.btnSearch = page.locator('#search button');
    }

    /**
     * Verifies the home page exists
     * @returns Promise<boolean> - true if the store home page is displayed
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return (await this.page.title()) === 'Your Store';
        } catch (error) {
            console.log(`Error checking home page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies the "Login" link is shown in the opened My Account dropdown (customer is logged out)
     * @returns Promise<boolean> - true if the Login link is displayed
     */
    async isLoginLinkExists(): Promise<boolean> {
        try {
            await this.lnkLogin.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking Login link: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether the "Logout" link is present in the My Account dropdown (customer is logged in).
     * Call after the dropdown is open, e.g. after isLoginLinkExists().
     * @returns Promise<boolean> - true if a Logout link is present
     */
    async isLogoutLinkExists(): Promise<boolean> {
        return (await this.lnkLogout.count()) > 0;
    }

    /**
     * Clicks the "My Account" link in the header to open the account dropdown
     */
    async clickMyAccount(): Promise<void> {
        await this.lnkMyAccount.click();
    }

    /**
     * Clicks the "Register" link in the My Account dropdown
     * @returns Promise<RegistrationPage> - Instance of the registration page
     */
    async clickRegister(): Promise<RegistrationPage> {
        await this.lnkRegister.click();
        return new RegistrationPage(this.page);
    }

    /**
     * Clicks the "Login" link in the My Account dropdown
     * @returns Promise<LoginPage> - Instance of the login page
     */
    async clickLogin(): Promise<LoginPage> {
        await this.lnkLogin.click();
        return new LoginPage(this.page);
    }

    /**
     * Clicks the "Logout" link in the My Account dropdown
     * @returns Promise<LogoutPage> - Instance of the logout page
     */
    async clickLogout(): Promise<LogoutPage> {
        await this.lnkLogout.click();
        return new LogoutPage(this.page);
    }

    /**
     * Searches for a product using the header search box
     * @param productName - Product name to search for
     * @returns Promise<SearchResultsPage> - Instance of the search results page
     */
    async searchProduct(productName: string): Promise<SearchResultsPage> {
        await this.txtSearch.fill(productName);
        await this.btnSearch.click();
        return new SearchResultsPage(this.page);
    }

    /**
     * Clicks the "Shopping Cart" link in the header
     * @returns Promise<ShoppingCartPage> - Instance of the shopping cart page
     */
    async clickShoppingCart(): Promise<ShoppingCartPage> {
        await this.lnkShoppingCart.click();
        return new ShoppingCartPage(this.page);
    }
}
