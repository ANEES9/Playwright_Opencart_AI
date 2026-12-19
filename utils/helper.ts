export class Helper {
  // Converts a price string such as "$1,202.00" to a number (1202)
  static convertPriceToNumber(price: string): number {
    const cleanedPrice = price.replace(/[^0-9.]/g, "");
    return Number(cleanedPrice);
  }

  // Returns fixed product details used in tests
  static getProductDetails() {
    return {
      productName: "MacBook",
      productQuantity: "1",
      totalPrice: "$602.00",
    };
  }

  // Reads a required environment variable and fails clearly if it is missing
  private static requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
      throw new Error(
        `Missing environment variable: ${name}. Set it in .env (local), GitHub Secrets (Actions) or Jenkins Credentials (Jenkins).`
      );
    }
    return value;
  }

  // Returns login details from environment variables (APP_EMAIL / APP_PASSWORD)
  static getLoginDetails() {
    return {
      email: this.requireEnv("APP_EMAIL"),
      password: this.requireEnv("APP_PASSWORD"),
    };
  }
}
