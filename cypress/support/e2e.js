import "@shelex/cypress-allure-plugin";
import "@cypress/grep";
import "./commands";
import "allure-cypress"

const { register: registerCypressGrep } = require('@cypress/grep')

registerCypressGrep() 

beforeEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

afterEach(function () {
  if (this.currentTest && this.currentTest.state === "failed") {
    const testName = this.currentTest.title.replace(/[^a-z0-9-_]/gi, "_");
    cy.screenshot(`ECHEC_${testName}`, { capture: "runner", overwrite: true });
  }
});
