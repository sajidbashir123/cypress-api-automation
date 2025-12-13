describe("API Testing", () => {
  it(" Get method", () => {
    cy.request({
      method: "GET",
      url: "https://www.bstackdemo.com/",
    }).then((response) => {
      expect(response.status).to.equal(200);
    });
  });
});
