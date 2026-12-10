describe("Pencarian event", () => {
  it("[TC-AUTO-001][TCond-014] Pencarian kata kunci menampilkan event yang relevan", () => {
    cy.visit("/");

    cy.get("#eventCards .card", { timeout: 30000 })
      .should("have.length.at.least", 1)
      .first()
      .find("h3")
      .invoke("text")
      .then((rawTitle) => {
        const title = rawTitle.trim();
        cy.get("#eventSearch").type(title);
        cy.get("#eventCards .card").should("have.length.at.least", 1);
        cy.contains("#eventCards .card h3", title).should("be.visible");
        cy.get("#eventEmptyState").should("have.class", "hidden");
      });
  });
});
