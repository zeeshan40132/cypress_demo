describe("INTEGRATION TESTING - Registration Flow", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/registration.html");
    cy.wait(1000);
  });

  it("should register successfully and navigate to dashboard", () => {

    // Initial state
    cy.get("#registerBtn").should("be.disabled");
    cy.wait(800);

    // Enter valid inputs
    cy.get("#regUsername").type("zeeshan");
    cy.wait(800);

    cy.get("#regPassword").type("123456");
    cy.wait(800);

    cy.get("#termsCheckbox").check();
    cy.wait(800);

    // Submit
    cy.get("#registerBtn").should("not.be.disabled").click();
    cy.wait(1500);

    // Integration validation (MOST IMPORTANT)
    cy.url().should("include", "success.html");

    cy.contains("Welcome to the Dashboard").should("be.visible");
  });

});