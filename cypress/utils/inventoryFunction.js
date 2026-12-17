export function addProduct(productName) {
  cy.contains(".inventory_item", productName)
    .contains("Add to cart")
    .click();
}

export function removeProduct(productName) {
  cy.contains(".inventory_item", productName)
    .contains("Remove")
    .click();
}

export function verifyCart(count) {
  cy.get(".shopping_cart_badge")
    .should("have.text", count);
}