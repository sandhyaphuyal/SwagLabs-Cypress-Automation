const LoginPage = require("../support/pages/loginPage");
const InventoryPage = require("../support/pages/inventoryPage");

describe("Login Scenarios", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("logs in successfully with a valid user", () => {
    loginPage.enterUsername("standard_user");
    loginPage.usernameInput().should("be.visible");
    loginPage.enterPassword("secret_sauce");
    loginPage.submit();
    inventoryPage.assertLoaded();
  });

  it("supports alternate selectors for login controls", () => {
    loginPage.usernameInputWithClasses().type("standard_user");
    loginPage.usernameInputByIdOrDataTest().should("be.visible");
    loginPage.inputsWithClasses().should("have.length", 2);
    loginPage.passwordInputWithClasses().type("secret_sauce");
    loginPage.submitWithXPath();
    inventoryPage.assertLoaded();
  });

  it("blocks login and shows an error for a locked-out user", () => {
    loginPage.login("locked_out_user", "secret_sauce");
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    loginPage
      .errorMessage().should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out.");
  });

  it("shows an error for an incorrect password with a valid username", () => {
    loginPage.login("standard_user", "wrong_password");
    loginPage
      .errorMessage().should("be.visible")
      .and("contain.text","Username and password do not match any user in this service");
  });

  it("shows an error for an incorrect username", () => {
    loginPage.login("invalid_user", "secret_sauce");
    loginPage
      .errorMessage().should("be.visible")
      .and( "contain.text", "Username and password do not match any user in this service" );
  });

  it("shows an error when credentials are submitted empty", () => {
    loginPage.submit();
    loginPage
      .errorMessage()
      .should("be.visible")
      .and("contain.text", "Username is required");
  });
  
});
