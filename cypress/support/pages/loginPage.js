class LoginPage {
  visit() {
    cy.visit("/");
  }

  //locator methods or getter methods
  usernameInput() {
    return cy.get('[data-test="username"]');
  }
    //locator methods
  passwordInput() {
    return cy.get('[data-test="password"]');
  }
    //locator methods
  loginButton() {
    return cy.get('[data-test="login-button"]');
  }
    //locator methods
  errorMessage() {
    return cy.get('[data-test="error"]');
  }
  //action methods or setter methods
  enterUsername(username) {
    this.usernameInput().type(username);
  }
  //action methods or setter methods
  enterPassword(password) {
    this.passwordInput().type(password);
  }
    //action methods
  submit() {
    this.loginButton().click();
  }
   //reusable method contains three small methods to login with username and password
  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.submit();
  }

  usernameInputWithClasses() {    
    return cy.get("#user-name.input_error.form_input");
  }

  usernameInputByIdOrDataTest() {
    return cy.get('#user-name, [data-test="username"]');
  }

  inputsWithClasses() {
    return cy.get(".input_error.form_input");
  }

  passwordInputWithClasses() {
    return cy.get("#password.input_error.form_input");
  }

  submitWithXPath() {
    cy.xpath('//*[@id="login-button"] | //*[@data-test="login-button"]').click();
  }
}

module.exports = LoginPage;
