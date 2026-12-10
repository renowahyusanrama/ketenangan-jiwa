describe("Pencarian event tanpa hasil", () => {
  it("[TC-AUTO-002][TCond-016] Kata kunci tanpa hasil menampilkan empty state", () => {
    cy.visit("/");

    cy.get("#eventCards .card", { timeout: 30000 }).should(
      "have.length.at.least",
      1,
    );

    cy.get("#eventSearch").type("zzz-tidak-ada-999");

    cy.get("#eventCards .card").should("have.length", 0);
    cy.get("#eventEmptyState")
      .should("be.visible")
      .and("contain.text", "Tidak ada event yang cocok");
  });
});
