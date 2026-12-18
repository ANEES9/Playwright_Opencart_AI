import { Page, Locator } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly headingSearchResults: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingSearchResults = page.getByRole('heading', { name: 'Products meeting the search criteria', level: 2 });
    }

    /**
     * Returns the product name link in the results (exact match, so "MacBook" does not match "MacBook Air")
     * @param productName - Product name to find
     * @returns Locator - The product title link
     */
    private getProductLink(productName: string): Locator {
        return this.page.getByRole('heading', { level: 4 }).getByRole('link', { name: productName, exact: true });
    }

    /**
     * Verifies the search results page exists
     * @returns Promise<boolean> - true if the results heading is displayed
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            await this.headingSearchResults.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies a product appears in the search results
     * @param productName - Exact product name
     * @returns Promise<boolean> - true if the product is listed
     */
    async isProductExists(productName: string): Promise<boolean> {
        try {
            await this.getProductLink(productName).waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking product in results: ${error}`);
            return false;
        }
    }

    /**
     * Gets the names of all products listed in the search results
     * @returns Promise<string[]> - Product names
     */
    async getProductNames(): Promise<string[]> {
        const names = await this.page.getByRole('heading', { level: 4 }).getByRole('link').allTextContents();
        return names.map((name) => name.trim());
    }

    /**
     * Opens the product details page for a product in the results
     * @param productName - Exact product name
     * @returns Promise<ProductPage> - Instance of the product page
     */
    async selectProduct(productName: string): Promise<ProductPage> {
        await this.getProductLink(productName).click();
        return new ProductPage(this.page);
    }
}
