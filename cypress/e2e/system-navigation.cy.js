describe("SYSTEM TESTING - Internal Navigation", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/index.html");
    cy.wait(1200);

    cy.get("#username").type("admin");
    cy.wait(800);

    cy.get("#password").type("1234");
    cy.wait(800);

    cy.get("#loginBtn").click();
    cy.wait(1500);
  });

  it("should navigate from dashboard to profile and back", () => {

    cy.get("#profileLink").should("be.visible");
    cy.wait(800);
    cy.get("#profileLink").click();
    cy.wait(1500);

    cy.url().should("include", "profile.html");
    cy.contains("User Profile").should("be.visible");
    cy.wait(1000);

    cy.get("#backBtn").click();
    cy.wait(1500);

    cy.url().should("include", "success.html");
  });

  it("should navigate to about page and show content", () => {

    cy.get("#aboutLink").should("be.visible");
    cy.wait(800);
    cy.get("#aboutLink").click();
    cy.wait(1500);

    cy.url().should("include", "about.html");
    cy.contains("About This Application").should("be.visible");
  });

});
