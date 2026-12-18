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

  // Returns fixed login details used in tests
  static getLoginDetails() {
    return {
      email: "pavanol@xyz.com",
      password: "test@123",
    };
  }
}
