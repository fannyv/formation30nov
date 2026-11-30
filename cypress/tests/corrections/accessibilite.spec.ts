describe('Accessibilité du formulaire', () => {
  it('contrôle la page de connexion', () => {
    cy.visit('/signin')
    cy.injectAxe()
    cy.checkA11y()
  })
})