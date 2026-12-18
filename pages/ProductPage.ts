import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly headingProductName: Locator;
    private readonly lblPrice: Locator;
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly msgSuccess: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingProductName = page.locator('#content').getByRole('heading', { level: 1 });
        this.lblPrice = page.locator('#content').getByRole('heading', { level: 2, name: /^\$/ });
        this.txtQuantity = page.getByRole('textbox', { name: 'Qty' });
        this.btnAddToCart = page.getByRole('button', { name: 'Add to Cart' });
        this.msgSuccess = page.locator('.alert-success');
    }

    /**
     * Verifies the product details page exists for the given product
     * @param productName - Expected product name
     * @returns Promise<boolean> - true if the product heading and Add to Cart button are displayed
     */
    async isProductPageExists(productName: string): Promise<boolean> {
        try {
            await this.btnAddToCart.waitFor({ state: 'visible' });
            return (await this.getProductName()) === productName;
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name heading
     * @returns Promise<string> - Product name
     */
    async getProductName(): Promise<string> {
        return (await this.headingProductName.textContent())?.trim() ?? '';
    }

    /**
     * Gets the displayed product price (e.g. "$602.00")
     * @returns Promise<string> - Product price
     */
    async getProductPrice(): Promise<string> {
        return (await this.lblPrice.textContent())?.trim() ?? '';
    }

    /**
     * Sets the quantity field
     * @param quantity - Quantity to enter
     */
    async setQuantity(quantity: string): Promise<void> {
        await this.txtQuantity.fill(quantity);
    }

    /**
     * Clicks Add to Cart and waits for the success message
     */
    async addToCart(): Promise<void> {
        try {
            await this.btnAddToCart.click();
            await this.msgSuccess.waitFor({ state: 'visible' });
        } catch (error) {
            console.log(`Error adding product to cart: ${error}`);
            throw error;
        }
    }

    /**
     * Gets the add-to-cart success message
     * @returns Promise<string> - Success message text
     */
    async getConfirmationMsg(): Promise<string> {
        return (await this.msgSuccess.textContent())?.trim() ?? '';
    }
}
