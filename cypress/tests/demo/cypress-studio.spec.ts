import { User } from "models";

describe("Cypress Studio Demo", function () {
  beforeEach(function () {
    cy.task("db:seed");

    cy.database("find", "users").then((user: User) => {
      cy.login(user.username, "s3cret", { rememberUser: true });
    });
  });
  it("create new transaction", function () {
    // Extend test with Cypress Studio
  });
  it("create new bank account", function () {
    // Extend test with Cypress Studio
  });
});

it('test', function() {
  cy.visit('localhost:3000')
  
  cy.get('#root form.SignInForm-form').click();
  cy.get('#username-helper-text').click();
  cy.get('[name="password"]').click();
  cy.get('#root span:nth-child(2)').click();
  cy.get('[data-test="signin-remember-me"] [name="remember"]').check();
  cy.get('#root span:nth-child(2)').click();
  cy.get('[data-test="signin-remember-me"] [name="remember"]').uncheck();
});
