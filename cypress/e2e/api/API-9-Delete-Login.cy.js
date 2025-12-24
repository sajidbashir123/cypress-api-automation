it("API-9: Delete Login", () => {
  cy.request({
    method: "DELETE",
    url: "https://automationexercise.com/api/verifyLogin",
    failOnStatusCode: false,
    form: true,
  }).then((response) => {
    const body = JSON.parse(response.body);
    expect(body.responseCode).to.eq(405);
    expect(body.message).to.eq("This request method is not supported.");
  });
});
