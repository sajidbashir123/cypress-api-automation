it("API-13: User updated", () => {
  cy.request({
    method: "PUT",
    url: "https://automationexercise.com/api/updateAccount",
    body: {
      email: "sajidbashirsqae@gmail.com",
      password: "Test#123",
      name: "Sajid updated updated",
      zipcode: "54000",
      address1: "Lahore updated 1",
    },
    failOnStatusCode: false,
    form: true,
  }).then((response) => {
    const body = JSON.parse(response.body);

    expect(body.responseCode).to.eq(200);
    expect(body.message).to.eq("User updated!");
  });
});
