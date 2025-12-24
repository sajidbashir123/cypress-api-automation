/// <reference types="cypress" />

describe("Search Product API Test", () => {
  const apiUrl = "https://automationexercise.com/api/searchProduct";

  it("API-5: search product", () => {
    cy.request({
      method: "POST",
      url: apiUrl,
      failOnStatusCode: false,
      form: true,
      body: {
        search_product: "jean",
      },
    }).then((response) => {
      const body = JSON.parse(response.body);
      expect(body.responseCode).to.eq(200);
      expect(body).not.to.be.null;
      expect(body.products).to.be.an("array");

      //further assertion on the products
      body.products.forEach((products) => {
        expect(products).to.have.keys(
          "id",
          "name",
          "price",
          "brand",
          "category"
        );
      });
    });
  });
});
