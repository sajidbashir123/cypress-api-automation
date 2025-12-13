it("API-7: POST To Verify Login with valid details", () => {
  cy.request({
    method: "POST",
    url: "https://automationexercise.com/api/verifyLogin",
    failOnStatusCode: false,
    form: true,
    body: {
      email: "sajidbashirsqae@gmail.com",
      password: "Test#123",
    },
  }).then((response) => {
    const body = JSON.parse(response.body);
    expect(body.responseCode).to.eq(200);
    expect(body.message).to.eq("User exists!");
  });
});
