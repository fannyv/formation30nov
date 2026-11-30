describe('Formulaire de connexion', () => {
  it('permet de manipuler les champs', () => {
    cy.visit('/signin')

    cy.get('[data-test="signin-username"]')
        .find('input')
        .type('formation')
        .should('have.value', 'formation')
        .clear()
        .should('not.have.value')


    cy.get('[data-test="signin-submit"]')
      .should('exist')
  })
})