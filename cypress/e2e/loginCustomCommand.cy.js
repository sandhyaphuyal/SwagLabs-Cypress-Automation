describe("Login Test", () => {

    it("Login with valid credentials", () => {

        cy.visit("/");

        cy.login("standard_user", "secret_sauce");
         cy.url().should("include", "/inventory.html");
    });
});