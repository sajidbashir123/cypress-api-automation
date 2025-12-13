describe("API Testing", () => {
  it("GET method - verify products list", () => {
    cy.request({
      method: "GET",
      url: "https://automationexercise.com/api/productsList",
    }).then((response) => {
      cy.log(response.body);
    });
  });
});
