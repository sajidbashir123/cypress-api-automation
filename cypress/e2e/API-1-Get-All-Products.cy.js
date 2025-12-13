/// <reference types="cypress" />

describe("API Testing", () => {
  it("API-1:verify all the products", () => {
    cy.request({
      method: "GET",
      url: "https://automationexercise.com/api/productsList",
      form: true,
      failOnStatusCode: false,
    }).then((response) => {
      const body = JSON.parse(response.body);

      expect(response.status).to.equal(200);
      expect(body.responseCode).to.equal(200);
      expect(body).to.have.property("products");
      expect(body.products).to.be.an("array");
      expect(body.products.length).to.be.greaterThan(0);
    });
  });
});
