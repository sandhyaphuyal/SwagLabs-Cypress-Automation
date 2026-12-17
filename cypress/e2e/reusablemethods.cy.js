const InventoryPage = require("../support/pages/inventoryPage");
// Import the LoginPage class
const LoginPage = require("../support/pages/loginPage");

describe("Inventory Scenarios", () => {
   //creating objects of the page classes
    const inventory = new InventoryPage();
    const loginPage = new LoginPage();

    beforeEach(() => {
        loginPage.visit();
        loginPage.login("standard_user", "secret_sauce");
        // Verify inventory page is loaded
        inventory.assertLoaded();
    });
 
    it("TC_01 - Add multiple products to cart", () => {
      inventory.addToCart("Sauce Labs Backpack");
      //added inventory object to add another product to cart
      inventory.addToCart("Sauce Labs Bike Light");
      // Verify cart count
      inventory.verifyCartCount("2");
    });

    it("TC_02 - Remove product from cart", () => {
        inventory.addToCart("Sauce Labs Backpack");
        inventory.removeFromCart("Sauce Labs Backpack");
        // Verify cart badge is removed
        cy.get(".shopping_cart_badge").should("not.exist");
    });

});
