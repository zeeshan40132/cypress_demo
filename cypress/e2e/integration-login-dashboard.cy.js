describe("INTEGRATION TESTING - Login to Dashboard", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/index.html");
  });

  it("should complete full login flow and redirect to dashboard", () => {

    // Initial state
    cy.get("#loginBtn").should("be.disabled");
    cy.get("#error").should("not.be.visible");
     cy.wait(800);

    // Enter username only
    cy.get("#username").type("admin");
    cy.get("#loginBtn").should("be.disabled");
     cy.wait(800);

    // Enter password
    cy.get("#password").type("1234");
    cy.get("#loginBtn").should("not.be.disabled");
     cy.wait(800);

    // Login
    cy.get("#loginBtn").click();
     cy.wait(800);

    // Integration validation
    cy.url().should("include", "success.html");
    cy.contains("Welcome to the Dashboard!").should("be.visible");
  });

});
