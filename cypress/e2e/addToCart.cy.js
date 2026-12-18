// cypress/e2e/cart-badge-increment.cy.js
describe("Inventory Page - Cart Badge Increment", () => {
  before(() => {
    cy.log("Starting Cart Badge Increment test suite");
  });

  beforeEach(() => {
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

  afterEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  after(() => {
    cy.log("Completed Cart Badge Increment test suite");
  });

 it("should increase cart count by 1 after adding an item", () => {
  // Get cart count before adding an item
   cy.xpath("(//button[text()='Add to cart'])[1]").click();
  let beforeCount;
  cy.get('[data-test="shopping-cart-badge"]')
    .invoke('text')
    .then((text) => {
      beforeCount = parseInt(text.trim());
    });
    
  cy.xpath("(//button[text()='Add to cart'])[2]").click();
  // Get cart count after adding an item
  cy.get('[data-test="shopping-cart-badge"]')
    .invoke('text')
    .then((text) => {
      let afterCount = parseInt(text.trim());
      expect(afterCount - beforeCount).to.equal(1);
      cy.wait(1000); // Wait for 1 second to observe the change in cart count
    });
});

});