describe("UNIT TESTING - Detailed Registration Page Test", () => {

  beforeEach(() => {
    cy.visit("http://localhost:8080/registration.html");
    cy.wait(1000); 
  });

  it("should validate registration form step-by-step", () => {

    cy.get("#registerBtn").should("be.disabled");
    cy.wait(800);

    cy.get("#userError").should("not.be.visible");
    cy.get("#passError").should("not.be.visible");
    cy.get("#successMsg").should("not.be.visible");
    cy.wait(800);

    cy.get("#regUsername").type("zeeshan");
    cy.wait(1000);

    cy.get("#registerBtn").should("be.disabled");

    cy.get("#regPassword").type("123");
    cy.wait(1000);

    // Password error should appear automatically
    cy.get("#passError").should("be.visible");

    // 4️⃣ Accept Terms
    cy.get("#termsCheckbox").check();
    cy.wait(800);

    // Still disabled due to short password
    cy.get("#registerBtn").should("be.disabled");

    // 5️⃣ Enter Valid Password
    cy.get("#regPassword").clear().type("123456");
    cy.wait(1000);

    cy.get("#passError").should("not.be.visible");
    cy.get("#registerBtn").should("not.be.disabled");

    // 6️⃣ Submit Valid Form (NO REDIRECT in UNIT TEST)
    cy.get("#registerBtn").click();
    cy.wait(3500);

    // // 7️⃣ Final State Validation (SAME PAGE)
    // cy.get("#successMsg")
    //   .should("be.visible")
    //   .and("contain", "Registration Successful");

    // cy.get("#userError").should("not.be.visible");
    // cy.get("#passError").should("not.be.visible");
  });


  it("should reset the registration form completely", () => {

    // Fill the form
    cy.get("#regUsername").type("sameel");
    cy.wait(800);

    cy.get("#regPassword").type("123456");
    cy.wait(800);

    cy.get("#termsCheckbox").check();
    cy.wait(800);

    cy.get("#registerBtn").should("not.be.disabled");

    // Click reset (IMPORTANT: no submit before reset)
    cy.get("#resetBtn").click();
    cy.wait(1000);

    // Verify fields cleared
    cy.get("#regUsername").should("have.value", "");
    cy.get("#regPassword").should("have.value", "");
    cy.get("#termsCheckbox").should("not.be.checked");

    // Verify messages hidden
    cy.get("#successMsg").should("not.be.visible");
    cy.get("#userError").should("not.be.visible");
    cy.get("#passError").should("not.be.visible");

    // Verify button disabled again
    cy.get("#registerBtn").should("be.disabled");
  });

});
