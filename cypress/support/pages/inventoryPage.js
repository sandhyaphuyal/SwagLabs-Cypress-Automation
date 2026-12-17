class InventoryPage {
  inventoryList() {
    return cy.get(".inventory_list");
  }

  assertLoaded() {
    cy.url().should("include", "/inventory.html");
    this.inventoryList().should("be.visible");
  }
   //create a method to add product to cart by product name
  addToCart(productName) {
    cy.contains(".inventory_item", productName)
      .contains("Add to cart")
      .click();
      // cy.xpath( `//div[@data-test='inventory-item-name' and text()='${productName}']/ancestor::div[@class='inventory_item']//button`).click();
  }

  // create a method to remove product from cart by product name
  removeFromCart(productName) {
    cy.contains(".inventory_item", productName)
      .contains("Remove")
      .click();
  }

  // create a method to verify cart count
  verifyCartCount(count) {
    cy.get(".shopping_cart_badge")
      .should("have.text", count);
  }
 getProductNames() {
  return cy.get(".inventory_item_name")
    .then(($items) => Array.from($items, (item) => item.innerText.trim()));
}

getProductPrices() {
  return cy.get(".inventory_item_price")
    .then(($prices) =>
      Array.from($prices, (price) =>
        Number(price.innerText.trim().replace("$", ""))
      )
    );
}

}

module.exports = InventoryPage;
