const LoginPage = require("../support/pages/loginPage");
const InventoryPage = require("../support/pages/inventoryPage");

describe("DOM Element Assertions with POM", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("TC01 - verifies the username, password, and login button are visible", () => {
    loginPage.usernameInput().should("be.visible");
    loginPage.passwordInput().should("be.visible");
    loginPage.loginButton().should("be.visible");
  });

  it("TC02 - verifies the username value and password input type", () => {
    loginPage.usernameInput()
      .type("standard_user")
      .should("have.value", "standard_user");

    loginPage.passwordInput().should("have.attr", "type", "password");
  });

  it("TC03 - verifies login form controls are enabled", () => {
     
    // Timeout: waits up to 5 seconds for the element to become enabled
    loginPage.usernameInput().should("be.enabled", { timeout: 5000 });
   // loginPage.usernameInput().should("be.enabled");
    loginPage.passwordInput().should("be.enabled");
     // Fixed wait: waits for 2 seconds
    cy.wait(2000);
    loginPage.loginButton().should("be.enabled");
  });

  it("TC04 - verifies no login error is displayed initially", () => {
    loginPage.errorMessage().should("not.exist");
  });

  it("TC05 - verifies an error is displayed for invalid credentials", () => {
    loginPage.login("invalid_user", "secret_sauce");

    loginPage.errorMessage()
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
  });

  it("TC06 - verifies the inventory page title after successful login", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();

    cy.get('[data-test="title"]').should("have.text", "Products");
  });

  it("TC07 - verifies the inventory contains the Sauce Labs Backpack", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();

    cy.contains(".inventory_item", "Sauce Labs Backpack").should("be.visible");
  });

  it("TC08 - verifies the shopping cart link exists after login", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();

    cy.get('[data-test="shopping-cart-link"]').should("exist");
  });
});