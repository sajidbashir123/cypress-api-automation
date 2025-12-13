/// <reference types="cypress" />

describe("API Test", () => {
  it("API-2: Post to all brands", () => {
    cy.request({
      method: "POST",
      url: "https://automationexercise.com/api/productsList",
      body: {
        name: "sajid",
      },
    }).then((response) => {
      expect(response.body.responseCode).to.eq(405);
      expect(response.body.message).to.equal(
        "This request method is not supported."
      );
    });
  });
});
