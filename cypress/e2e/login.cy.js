describe("Login Scenarios", () => {
  
    beforeEach(() => {
    cy.visit("/");
  });

  it("logs in successfully with a valid user", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[class="input_error form_input"]').should('be.visible');
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

it("logs in successfully with a valid user", () => {
  // ID + class combined (matches #user-name that also has .form_input)
  cy.get("#user-name.input_error.form_input").type("standard_user");

  // OR selector using comma (matches either the ID selector or the attribute selector)
  cy.get('#user-name, [data-test="username"]').should("be.visible");

  // Class selector (note: both username and password inputs share these classes)
  cy.get(".input_error.form_input").should("have.length", 2);

  // ID + class combined on password field
  cy.get("#password.input_error.form_input").type("secret_sauce");

  // OR selector combining ID+class with data-test attribute on the login button
  //cy.get('#login-button.submit-button, [data-test="login-button"]').click();
  cy.xpath('//*[@id="login-button"] | //*[@data-test="login-button"]').click();
 
  cy.url().should("include", "/inventory.html");

  cy.get(".inventory_list").should("be.visible");


});

  it("blocks login and shows an error for a locked-out user", () => {
    cy.get('[data-test="username"]').type("locked_out_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out.");
  });

  it("shows an error for an incorrect password with a valid username", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_password");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "contain.text",
        "Username and password do not match any user in this service"
      );
  });

  it("shows an error for an incorrect username", () => {
    cy.get('[data-test="username"]').type("invalid_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "contain.text",
        "Username and password do not match any user in this service"
      );
  });

  it("shows an error when credentials are submitted empty", () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username is required");
  });

});
