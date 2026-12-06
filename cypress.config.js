const { defineConfig } = require("cypress");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");
const allureWriter = require("@shelex/cypress-allure-plugin/writer");
const { allureCypress } = require("allure-cypress/reporter");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://automationexercise.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",

    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    viewportWidth: 1366,
    viewportHeight: 768,

    setupNodeEvents(on, config) {
      // Grep : filtrer les tests par tags
      cypressGrepPlugin(config);

      // Mochawesome
      require("cypress-mochawesome-reporter/plugin")(on);

      // Allure
      allureWriter(on, config);
      allureCypress(on, config, {
        resultsDir: "./allure-results",
      });

      return config;
    },

    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports/mochawesome",
      overwrite: false,
      html: false,
      json: true,
      charts: true,
      embeddedScreenshots: true,
      inlineAssets: true,
    },
  },

  env: {
    allure: true,
  },
});