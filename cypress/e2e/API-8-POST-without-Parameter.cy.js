it("API-8: Login with out parameter", () => {
  cy.request({
    method: "POST",
    url: "https://automationexercise.com/api/verifyLogin",
    failOnStatusCode: false,
    form: true,
  }).then((response) => {
    const body = JSON.parse(response.body);
    expect(body.responseCode).to.eq(400);
    expect(body.message).to.eq(
      "Bad request, email or password parameter is missing in POST request."
    );
  });
});
