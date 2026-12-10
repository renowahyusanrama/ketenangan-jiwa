const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5500",
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 120000,
    video: true,
    screenshotOnRunFailure: true,
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {},
  },
});
