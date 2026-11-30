describe('Authentification', () => {
  const username = 'Heath93'
  const password = 's3cret'

  beforeEach(() => {
    cy.visit('/signin')
  })

  it('connecte un utilisateur valide', () => {
    cy.get('[data-test="signin-username"]')
      .type(username)

    cy.get('[data-test="signin-password"]')
      .type(password, { log: false })

    cy.get('[data-test="signin-submit"]')
      .click()

    // Vérifier la connexion
    cy.location('pathname')
      .should('not.eq', '/signin')

    cy.get('[data-test="sidenav-username"]')
      .should('be.visible')
      .and('contain.text', username)
  })

  it('refuse un mot de passe incorrect', () => {
    cy.get('[data-test="signin-username"]')
      .type(username)

    cy.get('[data-test="signin-password"]')
      .type('mauvaisMotDePasse', { log: false })

    cy.get('[data-test="signin-submit"]')
      .click()

    // L'utilisateur reste sur la page de connexion
    cy.location('pathname')
      .should('eq', '/signin')

    // Vérifier le message d'erreur
    cy.contains('Incorrect username or password.')
      .should('be.visible')
  })
})