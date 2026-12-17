
const LoginPage = require("../support/pages/loginPage");
// Import test data
const loginData = require("../fixtures/loginData.json");

describe("Data Driven Login Testing", () => {

    const loginPage = new LoginPage();
    // Execute test for each data set
    loginData.forEach((data) => {
        it(data.testCase, () => {
            cy.visit('/');
            loginPage.login(data.username, data.password);
            // Verify successful login
            if (data.expectedResult === "success") {
                cy.url().should("include", "/inventory.html");
                cy.get(".title").should("have.text", "Products");
            } else {
                // Verify error message
                loginPage.errorMessage().should("be.visible").and("have.text", data.expectedResult);
            }
        });

    });

});
