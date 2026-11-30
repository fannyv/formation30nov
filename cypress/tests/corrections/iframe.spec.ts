describe('Enquête sur les iframes', () => {
  it('interagit avec un formulaire intégré', () => {
    cy.visit('/signin')

    cy.document().then((doc) => {
      const iframe = doc.createElement('iframe')

      iframe.setAttribute('data-test', 'atelier-iframe')
      iframe.title = 'Formulaire de démonstration'

      iframe.srcdoc = `
        <html>
          <body>
            <label for="nom">Votre nom</label>
            <input id="nom" type="text" />
          </body>
        </html>
      `

      doc.body.appendChild(iframe)
    })

    // À vous de retrouver le champ dans l'iframe !
  })
})