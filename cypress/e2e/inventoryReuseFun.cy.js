import {
  addProduct,
  removeProduct,
  verifyCartCount,
} from "../utils/inventoryFunction";

describe("Cart Scenarios", () => {

    beforeEach(() => {
    // Runs before each individual test
    cy.visit("/");
  });

  it("Remove product from cart", () => {
     cy.get('[data-test="username"]').type("standard_user");
    cy.get('[class="input_error form_input"]').should("be.visible");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
    addProduct("Sauce Labs Backpack");
    removeProduct("Sauce Labs Backpack");
    cy.get(".shopping_cart_badge")
      .should("not.exist");
  });
});