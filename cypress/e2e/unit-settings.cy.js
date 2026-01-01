describe("UNIT TESTING - Settings Page", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/settings.html");
    cy.wait(1000);
  });

  it("should toggle notification checkbox", () => {
    cy.get("#notifyCheckbox").check();
    cy.wait(800);

    cy.get("#notifyCheckbox").should("be.checked");
  });

  it("should enable save button when dark theme is selected", () => {
    cy.get("#theme").select("dark");
    cy.wait(800);

    cy.get("#saveBtn").should("not.be.disabled");
  });

  it("should apply dark theme to the page", () => {
    cy.get("#theme").select("dark");
    cy.wait(1000);

    cy.get("body").should("have.class", "dark");
  });

  it("should save settings and show success message", () => {
    cy.get("#notifyCheckbox").check();
    cy.wait(800);

    cy.get("#saveBtn").click();
    cy.wait(1200);

    cy.get("#message")
      .should("be.visible")
      .and("contain", "Settings Saved Successfully");
  });

});
