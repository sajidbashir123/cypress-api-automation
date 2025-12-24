it("API-13: User updated", () => {
  cy.fixture("updateUser").then((UpdateData) => {
    cy.request({
      method: "PUT",
      url: "https://automationexercise.com/api/updateAccount",
      body: UpdateData,
      failOnStatusCode: false,
      form: true,
    }).then((response) => {
      const body = JSON.parse(response.body);

      expect(body.responseCode).to.eq(200);
      expect(body.message).to.eq("User updated!");
    });
  });
});
