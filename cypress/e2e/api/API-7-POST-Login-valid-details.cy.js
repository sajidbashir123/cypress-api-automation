describe("API Testing", () => {
  before("Create user", () => {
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
  // Verify Valid Login
  it("API-7: POST To Verify Login with valid details", () => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "POST",
        url: "https://automationexercise.com/api/verifyLogin",
        failOnStatusCode: false,
        form: true,
        body: {
          email: userData.email,
          password: userData.password,
        },
      }).then((response) => {
        const body = JSON.parse(response.body);
        expect(body.responseCode).to.eq(200);
        expect(body.message).to.eq("User exists!");
      });
    });
  });

  after("Delete user to verify Login", () => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "DELETE",
        url: "https://automationexercise.com/api/deleteAccount",
        body: {
          email: userData.email,
          password: userData.password,
        },
        failOnStatusCode: false,
        form: true,
      }).then((response) => {
        const body = JSON.parse(response.body);
        expect(body.responseCode).to.eq(200);
        expect(body.message).to.eq("Account deleted!");
      });
    });
  });
});
