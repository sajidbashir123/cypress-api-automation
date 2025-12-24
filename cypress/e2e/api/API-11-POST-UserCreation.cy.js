/// <reference types="cypress" />

describe("User", () => {
  // Create User
  it("API-11: Verify user creation", () => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "POST",
        url: "https://automationexercise.com/api/createAccount",
        body: {
          name: userData.name,
          email: userData.email,
          password: userData.password,
          firstname: userData.firstname,
          lastname: userData.lastname,
          address1: userData.address1,
          country: userData.country,
          state: userData.state,
          city: userData.city,
          zipcode: userData.zipcode,
          mobile_number: userData.mobile_number,
        },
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
  after("Delete user to verify Login", () => {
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
