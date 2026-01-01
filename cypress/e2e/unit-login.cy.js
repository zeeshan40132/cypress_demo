describe("UNIT TESTING - Login Page", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/index.html");
    cy.wait(1000);
  });

  it("should validate initial state of login page", () => {
    cy.get("#loginBtn").should("be.disabled");
    cy.wait(800);

    cy.get("#error").should("not.be.visible");
    cy.wait(800);

    cy.get("#successMsg").should("not.be.visible");
    cy.wait(800);
  });

  it("should show error for invalid login", () => {
    cy.get("#username").type("admin");
    cy.wait(1000);

    cy.get("#password").type("wrongpassword");
    cy.wait(1000);

    cy.get("#loginBtn").should("not.be.disabled");
    cy.wait(800);

    cy.get("#loginBtn").click();
    cy.wait(1500);

    cy.get("#error").should("be.visible");
    cy.get("#successMsg").should("not.be.visible");
  });

 it("should not allow login when fields are empty", () => {
  cy.get("#loginBtn").should("be.disabled");
  cy.wait(1000);

  cy.get("#error").should("not.be.visible");
});




  it("should login successfully with correct credentials", () => {
  cy.get("#username").type("admin");
  cy.wait(500);

  cy.get("#password").type("1234");
  cy.wait(500);

  cy.get("#loginBtn")
    .should("not.be.disabled")
    .click();

  cy.wait(1500);


  cy.url().should("include", "success.html");
});


});
