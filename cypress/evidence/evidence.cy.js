describe("Bukti fitur Modul 5", () => {
  const scrollTo = (selector, offset = 110) => {
    cy.document().then((doc) => {
      doc.documentElement.style.scrollBehavior = "auto";
    });
    cy.get(selector).then(($el) => {
      cy.window().then((win) => {
        const top = $el[0].getBoundingClientRect().top + win.scrollY - offset;
        win.scrollTo(0, Math.max(0, top));
      });
    });
    cy.wait(400);
  };

  it("mengambil screenshot keadaan aplikasi untuk laporan", () => {
    cy.viewport(1280, 800);

    cy.visit("/");
    cy.get("#eventCards .card", { timeout: 30000 }).should(
      "have.length.at.least",
      1
    );
    scrollTo("#event", 0);
    cy.screenshot("01-daftar-event", { capture: "viewport" });

    cy.get("#eventCards .card")
      .first()
      .find("h3")
      .invoke("text")
      .then((rawTitle) => {
        cy.get("#eventSearch").type(rawTitle.trim());
        cy.get("#eventCards .card").should("have.length.at.least", 1);
        scrollTo("#event", 0);
        cy.screenshot("02-hasil-pencarian", { capture: "viewport" });
      });

    cy.get("#eventSearch").clear().type("zzz-tidak-ada-999");
    cy.get("#eventEmptyState")
      .should("be.visible")
      .and("contain.text", "Tidak ada event yang cocok");
    scrollTo("#event", 0);
    cy.screenshot("03-empty-state", { capture: "viewport" });

    cy.visit("/");
    cy.get("#eventCards .card", { timeout: 30000 })
      .first()
      .find("a.btn")
      .contains("Daftar")
      .click();
    cy.get("#priceRegularLabel").should("not.be.empty");
    scrollTo("#ticketChoice", 110);
    cy.screenshot("04-detail-reguler", { capture: "viewport" });

    cy.get("#ticketVipBtn").then(($vipBtn) => {
      if ($vipBtn.hasClass("hidden") || $vipBtn.is(":disabled")) return;
      cy.wrap($vipBtn).click();
      cy.get("#priceVipLabel").should("not.be.empty");
      scrollTo("#ticketChoice", 110);
      cy.screenshot("05-detail-vip", { capture: "viewport" });
      cy.get("#ticketRegularBtn").click();
    });

    cy.get('#paymentForm input[name="name"]').clear().type("Reno Test");
    cy.get('#paymentForm label[for="male"]').click();
    cy.get('#paymentForm input[name="email"]')
      .clear()
      .type("reno@yahoo.com");
    cy.get('#paymentForm input[name="phone"]').clear().type("081234567890");
    cy.wait(700);
    cy.get("#payNowBtn").click();
    cy.get("#paymentHint")
      .should("contain.text", "Email harus menggunakan Gmail")
      .and("have.class", "error");
    scrollTo("#paymentHint", 430);
    cy.screenshot("06-validasi-email-non-gmail", { capture: "viewport" });
  });
});
