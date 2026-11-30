describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
});

it('test', function() {
  cy.visit('http://lemagdutesteur.fr')
  
  cy.get('#cmplz-cookiebanner-1-optin button.cmplz-accept').click();
  cy.get('#menu-item-1054 a.ct-menu-link').click();
});