describe('Authentification', () => {
  it('affiche la page de connexion', () => {
    cy.visit('/signin')

    cy.get('[data-test="signin-username"]')
      .should('be.visible')
  })
})