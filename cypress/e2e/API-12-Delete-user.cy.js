/// <reference types="cypress" />

describe("User", () => {
  //First Create User -> If the user is already created with this email, you can skiped beforeEach block.
  beforeEach("Create user", () => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "POST",
        url: "https://automationexercise.com/api/createAccount",
        body: userData,
        failOnStatusCode: false,
        form: true,
      }).then((response) => {
        const body = JSON.parse(response.body);

        expect(body.responseCode).to.eq(201);
        expect(body.message).to.eq("User created!");
      });
    });
  });

  // Delete Ueser
  it("Delete user", () => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "DELETE",
        url: "https://automationexercise.com/api/deleteAccount",
        body: {
          email: userData.email,
          password: userData.password,
        },
        failOnStatusCode: false,
        form: true,
      }).then((response) => {
        const body = JSON.parse(response.body);
        expect(body.responseCode).to.eq(200);
        expect(body.message).to.eq("Account deleted!");
      });
    });
  });
});
