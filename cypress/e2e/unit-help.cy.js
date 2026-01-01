describe("UNIT TESTING - Help Page", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/help.html");
    cy.wait(1000);
  });

  it("should display all help sections", () => {
    cy.get("#help-login").should("be.visible");
    cy.wait(800);

    cy.get("#help-profile").should("be.visible");
    cy.wait(800);

    cy.get("#help-logout").should("be.visible");
  });

});
