it("API-10: Ivalid login user", () => {
  cy.request({
    method: "POST",
    url: "https://automationexercise.com/api/verifyLogin",
    body: {
      email: "ivalid@gmail.com",
      password: "invalid123",
    },
    failOnStatusCode: false,
    form: true,
  }).then((response) => {
    const body = JSON.parse(response.body);
    expect(body.responseCode).to.eq(404);
    expect(body.message).to.eq("User not found!");
  });
});
