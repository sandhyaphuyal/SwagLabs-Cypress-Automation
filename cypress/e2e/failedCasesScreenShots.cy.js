// e2e/domAssertions.cy.js
const LoginPage = require("../support/pages/loginPage");
const InventoryPage = require("../support/pages/inventoryPage");

describe("DOM Element Assertions with POM", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  afterEach(function () {
    if (this.currentTest.state === "failed") {
      const safeName = this.currentTest.title.replace(/[^a-zA-Z0-9_-]/g, "_");
      cy.screenshot(`failed-${safeName}`);
    }
  });

  it("TC01 - verifies login form visibility, input value, attribute, and enabled state", () => {
    cy.get("#login").should("be.visible");
    cy.get("#email").type("qa@test.com").should("have.value", "qa@test.com");
    cy.get('input[type="password"]').should("have.attr", "type", "password");
    cy.get("button").should("be.enabled");
  });

  it("TC02 - verifies hidden loader and non-existent error element", () => {
    cy.get(".loader").should("not.be.visible");
    cy.get(".error").should("not.exist");
  });

  it("TC03 - verifies disabled button and checked checkbox or radio", () => {
    cy.get("button").should("be.disabled");
    cy.get("#terms").check().should("be.checked");
  });

  it("TC04 - verifies exact text and partial text on UI elements", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();

    cy.get("h1").should("have.text", "Products");
    cy.get(".message").should("contain.text", "Success");
  });

  it("TC05 - verifies cart element exists in DOM after login", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();
    inventoryPage.cartLink().should("exist");
  });
});