describe("Login Scenarios", () => {
  before(() => {
    // Runs once before all tests in this describe block
    cy.log("Starting Login Scenarios test suite");
  });

  beforeEach(() => {
    // Runs before each individual test
    cy.visit("/");
  });

  afterEach(() => {
    // Runs after each individual test
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  after(() => {
    // Runs once after all tests in this describe block finish
    cy.log("Completed Login Scenarios test suite");
  });

  it("logs in successfully with a valid user", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[class="input_error form_input"]').should("be.visible");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });


  it("blocks login and shows an error for a locked-out user", () => {
    cy.get('[data-test="username"]').type("locked_out_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    cy.get('[data-test="error"]').should("be.visible")
    .and("contain.text", "Sorry, this user has been locked out.");
  });

  it("shows an error for an incorrect password with a valid username", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_password");
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]') .should("be.visible").and( "contain.text",
        "Username and password do not match any user in this service" );
  });

  it("shows an error for an incorrect username", () => {
    cy.get('[data-test="username"]').type("invalid_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]') .should("be.visible").and( "contain.text",
        "Username and password do not match any user in this service");
  });

  it("shows an error when credentials are submitted empty", () => {
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]') .should("be.visible")
     .and("contain.text", "Username is required");
  });
});