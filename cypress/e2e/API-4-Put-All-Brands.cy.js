/// <reference types="cypress" />

describe("API Testing", () => {
  it("API-4:Put to all brands", () => {
    cy.request({
      method: "PUT",
      url: "https://automationexercise.com/api/brandsList",
      body: {
        name: "sajid",
      },
    }).then((response) => {
      expect(response.body.responseCode).to.equal(405);
      expect(response.body.message).to.equal(
        "This request method is not supported."
      );
    });
  });
});
