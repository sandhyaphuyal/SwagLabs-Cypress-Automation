describe("Inventory Page - Sorting Scenarios", () => {
  before(() => {
    cy.log("Starting Inventory Sorting test suite");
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
    cy.log("Completed Inventory Sorting test suite");
  });

  it("collects all item prices into an array, logs them, and verifies the $29.99 format", () => {
    // Requires cypress-xpath
      // Get all item prices and store them in an array
  cy.xpath('//div[@data-test="inventory-item-price"]')
    .then(($prices) => {
      const pricesArray = [];
      $prices.each((index, element) => {
        pricesArray.push(Cypress.$(element).text().trim());
      });
      cy.log("Prices: " + pricesArray);
      // Define price format using Regex
      const priceRegex = /^\$\d+\.\d{2}$/;
      // Verify all prices match the format
      pricesArray.forEach((price) => {
        expect(price).to.match(priceRegex);
      });
    });
});


it("should verify sorting options", () => {
  // Expected sorting options
  const expectedOptions = [
    "Name (A to Z)",
    "Name (Z to A)",
    "Price (low to high)",
    "Price (high to low)"
  ];
  // Get actual sorting options
  cy.get('[data-test="product-sort-container"] option')
    .then(($options) => {
      const actualOptions = [];
      $options.each((index, element) => {
        actualOptions.push(Cypress.$(element).text().trim());
      });
      // Compare actual and expected options
      expect(actualOptions).to.deep.equal(expectedOptions);
    });
});

 it("should verify products are sorted alphabetically from A to Z", () => {
  cy.get('[data-test="product-sort-container"]').select("az");
  // Get product names from UI
  cy.get(".inventory_item_name").then(($items) => {
   const actualNames = [];
    $items.each((index, element) => {
   actualNames.push(Cypress.$(element).text().trim());
   });
    // Verify alphabetical order
    expect(actualNames).to.deep.equal([...actualNames].sort());
  });
 });

  it("sorts products by Name (Z to A)", () => {
    cy.get('[data-test="product-sort-container"]').select("za");
  // Get product names from UI
  cy.get(".inventory_item_name").then(($items) => {
   const actualNames = [];
    $items.each((index, element) => {
   actualNames.push(Cypress.$(element).text().trim());
   });
    // Verify alphabetical order
    expect(actualNames).to.deep.equal([...actualNames].sort().reverse());
  });
  });

 it("should verify products are sorted by price low to high", () => {
   cy.get('[data-test="product-sort-container"]').select("lohi");
   // Get product prices from UI
   cy.get(".inventory_item_price").then(($prices) => {
   const actualPrices = [];
   $prices.each((index, element) => {
   actualPrices.push(parseFloat(Cypress.$(element).text().replace("$", "")));
  });
   // Verify ascending price order
   expect(actualPrices).to.deep.equal([...actualPrices].sort((a, b) => a - b));
  });
});

  it("should verify products are sorted by price high to low", () => {
  cy.get('[data-test="product-sort-container"]').select("hilo");
  // Get product prices from UI
  cy.get(".inventory_item_price").then(($prices) => {
    const actualPrices = [];
    $prices.each((index, element) => {
      actualPrices.push(parseFloat(Cypress.$(element).text().replace("$", "")));
    });
    // Verify descending price order
    expect(actualPrices).to.deep.equal([...actualPrices].sort((a, b) => b - a));
  });
});

});