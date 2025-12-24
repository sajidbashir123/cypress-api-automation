describe("API Testing", () => {
  it("API-3: GET all brands", () => {
    cy.request({
      method: "GET",
      url: "https://automationexercise.com/api/brandsList",
    }).then((response) => {
      // Parse response because API returns JSON as string
      const body = JSON.parse(response.body);
      // Verify HTTP status code
      expect(response.status).to.equal(200);
      // Verify API responseCode
      expect(body.responseCode).to.equal(200);
      // Verify products property exist
      expect(body).to.have.property("brands");
      // Verify products is array
      expect(body.brands).to.be.an("array");
      // Verify product list is not empty
      expect(body.brands.length).to.be.greaterThan(0);
    });
  });
});
