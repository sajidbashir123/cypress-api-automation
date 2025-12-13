it("API-14: Get user detils by email", () => {
  cy.request({
    method: "GET",
    url: "https://automationexercise.com/api/getUserDetailByEmail?email=sajidbashirsqae@gmail.com",

    failOnStatusCode: false,
    form: true,
  }).then((response) => {
    const body = JSON.parse(response.body);

    expect(body.responseCode).to.eq(200);
    expect(body).not.to.be.null;
    expect(body).to.be.an("object");
    expect(body.user).to.have.all.keys(
      "address1",
      "address2",
      "birth_day",
      "birth_month",
      "birth_year",
      "city",
      "company",
      "country",
      "email",
      "first_name",
      "id",
      "last_name",
      "name",
      "state",
      "title",
      "zipcode"
    );
  });
});
