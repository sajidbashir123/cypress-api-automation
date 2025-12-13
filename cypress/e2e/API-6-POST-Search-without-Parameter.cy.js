/// <reference types="cypress" />

describe("Search Product API Test", () => {
  const apiUrl = "https://automationexercise.com/api/searchProduct";

  it("API-6: search without parameter", () => {
    cy.request({
      method: "POST",
      url: apiUrl,
    }).then((response) => {
      const body = JSON.parse(response.body);
      expect(body.responseCode).to.eq(400);
      expect(body.message).to.eq(
        "Bad request, search_product parameter is missing in POST request."
      );
    });
  });
});
