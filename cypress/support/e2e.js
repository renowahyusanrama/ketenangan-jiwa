Cypress.Commands.add("openFirstEvent", () => {
  cy.visit("/");
  cy.get("#eventCards .card", { timeout: 30000 })
    .first()
    .find("h3")
    .invoke("text")
    .then((title) => {
      cy.wrap(title.trim()).as("eventTitle");
    });
  cy.get("#eventCards .card")
    .first()
    .find("a.btn")
    .contains("Daftar")
    .click();
  cy.location("href").should("include", "event-detail.html?event=");
});
