describe("Validasi email peserta", () => {
  it("[TC-AUTO-004][TCond-023] Email non-Gmail ditolak sebelum pembayaran dibuat", () => {
    const paymentRequests = [];

    cy.intercept("POST", "**/api/payments/create", (req) => {
      paymentRequests.push(req.url);
      req.reply({ statusCode: 500, body: { error: "blocked by test" } });
    }).as("createPayment");

    cy.openFirstEvent();

    cy.get("@eventTitle").then((title) => {
      cy.get("#eventTitle").should("have.text", title);
    });
    cy.get("#priceRegularLabel").should("not.be.empty");
    cy.get("#paymentForm").should("be.visible");

    cy.get('#paymentForm input[name="name"]').clear().type("Reno Test");
    cy.get('#paymentForm label[for="male"]').click();
    cy.get("#male").should("be.checked");
    cy.get('#paymentForm input[name="email"]').clear().type("reno@yahoo.com");
    cy.get('#paymentForm input[name="phone"]').clear().type("081234567890");

    cy.wait(700);

    cy.get("#payNowBtn").click();

    cy.get("#paymentHint")
      .should("contain.text", "Email harus menggunakan Gmail")
      .and("have.class", "error");
    cy.get("#paymentResult").should("have.class", "hidden");
    cy.wrap(null).then(() => {
      expect(paymentRequests).to.have.length(0);
    });
  });
});
