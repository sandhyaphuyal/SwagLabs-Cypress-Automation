const LoginPage = require("../support/pages/loginPage");
const InventoryPage = require("../support/pages/inventoryPage");

describe("Common Cypress and Chai Assertions with POM", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();
  });

  // afterEach(function () {
  //   if (this.currentTest.state === "failed") {
  //     const safeName = this.currentTest.title.replace(/[^a-zA-Z0-9_-]/g, "_");
  //     cy.screenshot(`failed-${safeName}`);
  //   }
  // });

  it("TC01 - verifies primitive equality and inequality assertions", () => {
    expect(3).to.equal(3);
    expect("Success").to.not.equal("Failed");
  });

  it("TC02 - verifies true and false boolean assertions", () => {
    const a=true;
    expect(a).to.be.true;
    expect(false).to.be.false;
  });

  it("TC03 - verifies numeric comparison assertions", () => {
    cy.screenshot();
    expect(3).to.be.at.least(1);
    expect(3).to.be.at.most(10);
    expect(100).to.be.greaterThan(0);
    expect(3).to.be.lessThan(100);
  });

  it("TC04 - verifies a price string includes a dollar sign", () => {
    expect("$29.99").to.include("$");
  });

  it("TC05 - verifies a price string matches the currency format", () => {
    expect("$29.99").to.match(/^\$\d+\.\d{2}$/);
  });

  it("TC06 - verifies the cart badge after adding three products", () => {
    inventoryPage.addToCart("Sauce Labs Backpack");
    inventoryPage.addToCart("Sauce Labs Bike Light");
    inventoryPage.addToCart("Sauce Labs Bolt T-Shirt");
    inventoryPage.verifyCartCount("3");
  });

  it("TC07 - verifies the inventory contains six products", () => {
    inventoryPage.getProductNames().then((names) => {
      expect(names).to.have.length(6);
    });
  });

  it("TC08 - verifies the inventory includes the Sauce Labs Backpack", () => {
    inventoryPage.getProductNames().then((names) => {
      expect(names).to.include("Sauce Labs Backpack");
    });
  });

  it("TC09 - verifies inventory product names are unique", () => {
    inventoryPage.getProductNames().then((names) => {
      expect(new Set(names).size).to.equal(names.length);
    });
  });

  it("TC10 - verifies inventory prices are positive valid numbers", () => {
    inventoryPage.getProductPrices().then((prices) => {
      expect(prices).to.have.length(6);
      expect(prices.every((price) => Number.isFinite(price) && price > 0)).to.be.true;
    });
  });

  it("TC11 - verifies products are sorted by price from low to high", () => {
    cy.get('[data-test="product-sort-container"]').select("lohi");

    inventoryPage.getProductPrices().then((prices) => {
      expect(prices).to.deep.equal([...prices].sort((a, b) => a - b));
    });
  });
});