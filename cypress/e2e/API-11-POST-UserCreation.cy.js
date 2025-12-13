cy.fixture;

it("API-11: Verify user creation", () => {
  cy.fixture("createUser").then((userData) => {
    cy.request({
      method: "POST",
      url: "https://automationexercise.com/api/createAccount",
      body: userData,
      failOnStatusCode: false,
      form: true,
    }).then((response) => {
      const body = JSON.parse(response.body);

      expect(body.responseCode).to.eq(201);
      expect(body.message).to.eq("User created!");
    });
  });
});
