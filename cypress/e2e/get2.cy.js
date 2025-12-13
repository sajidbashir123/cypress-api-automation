describe("API Testing", () => {
  it(" Get method", () => {
    cy.request({
      method: "GET",
      url: "https://dummy.restapiexample.com/api/v1/employees",
    });
  });
});
