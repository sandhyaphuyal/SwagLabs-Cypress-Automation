// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
require("cypress-xpath");
import './commands'

const COMMAND_DELAY = 500; // milliseconds between commands

for (const command of ["visit", "click", "type", "clear", "reload"]) {
  Cypress.Commands.overwrite(command, (originalFn, ...args) => {
    const origVal = originalFn(...args);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(origVal);
      }, COMMAND_DELAY);
    });
  });
}

// Cypress.on("fail", (error, runnable) => {
//   const testTitle = runnable.title.replace(/[^a-zA-Z0-9_-]/g, "_");
//   cy.screenshot(`failure-${testTitle}`, { capture: "fullPage" });
//   throw error;
// });