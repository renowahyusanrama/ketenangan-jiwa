describe("Detail event dan pemilihan tiket", () => {
  it("[TC-AUTO-003][TCond-017][TCond-019][TCond-020] Detail event menampilkan data dan tipe tiket mengubah harga", () => {
    cy.openFirstEvent();

    cy.get("@eventTitle").then((title) => {
      cy.get("#eventTitle").should("have.text", title);
    });
    cy.get("#eventDate").should("not.be.empty");
    cy.get("#eventLocation").should("not.be.empty");
    cy.get("#eventSpeaker").should("not.be.empty");
    cy.get("#eventPrice")
      .invoke("text")
      .should("match", /Rp|Gratis/);

    cy.get("#ticketRegularBtn")
      .should("be.visible")
      .and("have.class", "active");
    cy.get("#priceRegularLabel")
      .should("not.be.empty")
      .invoke("text")
      .then((regularLabel) => {
        cy.get("#eventPrice").invoke("text").should("eq", regularLabel.trim());
      });

    cy.get("#ticketVipBtn").then(($vipBtn) => {
      if ($vipBtn.hasClass("hidden") || $vipBtn.is(":disabled")) {
        cy.log("Opsi VIP tidak tersedia pada event ini");
        return;
      }

      cy.wrap($vipBtn).click().should("have.class", "active");
      cy.get("#priceVipLabel")
        .should("not.be.empty")
        .invoke("text")
        .then((vipLabel) => {
          cy.get("#eventPrice").invoke("text").should("eq", vipLabel.trim());
        });

      cy.get("#ticketRegularBtn").click().should("have.class", "active");
      cy.get("#priceRegularLabel")
        .should("not.be.empty")
        .invoke("text")
        .then((regularLabel) => {
          cy.get("#eventPrice")
            .invoke("text")
            .should("eq", regularLabel.trim());
        });
    });
  });
});
