
describe('Accessibilité du formulaire', () => {
  it('contrôle la page de connexion', () => {
cy.visit('/signin')

cy.get('[data-test="signin-username"]')
  .should('be.visible')

cy.get('[data-test="signin-password"]')
  .should('be.visible')

cy.get('[data-test="signin-submit"]')
  .should('be.visible')
    })
})