import { Page, Locator } from '@playwright/test';

export class ShoppingCartPage {
    private readonly page: Page;

    // Locators
    private readonly headingShoppingCart: Locator;
    private readonly rowsCartItems: Locator;
    private readonly rowCartTotal: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingShoppingCart = page.getByRole('heading', { name: /^Shopping Cart/, level: 1 });
        this.rowsCartItems = page.locator('#content form tbody tr');
        // Exact "Total:" so the "Sub-Total:" row is not matched
        this.rowCartTotal = page.locator('#content table').last().locator('tr')
            .filter({ has: page.getByText('Total:', { exact: true }) });
    }

    /**
     * Returns the cart row for a product
     * @param productName - Exact product name
     * @returns Locator - The product's cart row
     */
    private getProductRow(productName: string): Locator {
        return this.rowsCartItems.filter({ has: this.page.getByText(productName, { exact: true }) });
    }

    /**
     * Verifies the shopping cart page exists
     * @returns Promise<boolean> - true if the "Shopping Cart" heading is displayed
     */
    async isShoppingCartPageExists(): Promise<boolean> {
        try {
            await this.headingShoppingCart.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking shopping cart page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies a product is present in the cart
     * @param productName - Exact product name
     * @returns Promise<boolean> - true if the product row is displayed
     */
    async isProductInCart(productName: string): Promise<boolean> {
        try {
            await this.getProductRow(productName).waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking product in cart: ${error}`);
            return false;
        }
    }

    /**
     * Gets the quantity of a product in the cart
     * @param productName - Exact product name
     * @returns Promise<string> - Quantity value
     */
    async getProductQuantity(productName: string): Promise<string> {
        return await this.getProductRow(productName).locator('input[name^="quantity"]').inputValue();
    }

    /**
     * Gets the unit price of a product in the cart
     * @param productName - Exact product name
     * @returns Promise<string> - Unit price (e.g. "$602.00")
     */
    async getProductUnitPrice(productName: string): Promise<string> {
        return (await this.getProductRow(productName).locator('td.text-right').first().textContent())?.trim() ?? '';
    }

    /**
     * Gets the cart's final "Total:" amount
     * @returns Promise<string> - Cart total (e.g. "$602.00")
     */
    async getCartTotal(): Promise<string> {
        return (await this.rowCartTotal.locator('td').last().textContent())?.trim() ?? '';
    }
}
