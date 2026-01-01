describe("END-TO-END TESTING - Full User Flow", () => {

  it("should complete full flow from login to logout with all navigations", () => {

    // 🔹 Step 1: Login
    cy.visit("http://localhost:8080/index.html");
    cy.wait(1200);

    cy.get("#username").type("admin");
    cy.wait(600);

    cy.get("#password").type("1234");
    cy.wait(600);

    cy.get("#loginBtn")
      .should("not.be.disabled")
      .click();
    cy.wait(1500);

    // 🔹 Step 2: Dashboard validation
    cy.url().should("include", "success.html");
    cy.contains("Welcome").should("be.visible");
    cy.wait(1200);

    // 🔹 Step 3: Profile Page
    cy.get("#profileLink").should("be.visible").click();
    cy.wait(1200);

    cy.url().should("include", "profile.html");
    cy.contains("User Profile").should("be.visible");
    cy.wait(1200);

    cy.go("back");
    cy.wait(1200);

    // 🔹 Step 4: About Page
    cy.get("#aboutLink").should("be.visible").click();
    cy.wait(1200);

    cy.url().should("include", "about.html");
    cy.contains("About").should("be.visible");
    cy.wait(1200);

    cy.go("back");
    cy.wait(1200);

    // 🔹 Step 5: Settings Page
    cy.get("#settings").should("be.visible").click();
    cy.wait(1200);

    cy.url().should("include", "settings.html");
    cy.contains("Settings").should("be.visible");
    cy.wait(1200);

    cy.go("back");
    cy.wait(1200);

    // 🔹 Step 6: Help Page
    cy.get("#help").should("be.visible").click();
    cy.wait(1200);

    cy.url().should("include", "help.html");
    cy.contains("Help").should("be.visible");
    cy.wait(1200);

    cy.go("back");
    cy.wait(1200);

    // 🔹 Step 7: Logout
    cy.get("#logoutBtn").should("be.visible").click();
    cy.wait(1200);

    // 🔹 Step 8: Logout Validation
    cy.url().should("include", "index.html");
    cy.contains("Login").should("be.visible");

  });

});
