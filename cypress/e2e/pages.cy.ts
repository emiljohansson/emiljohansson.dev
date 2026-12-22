/// <reference types="cypress" />

// Cypress fails a test when the page returns an error status or throws
context('Every page', () => {
	for (const page of Cypress.env('pages') as string[]) {
		it(`opens ${page}`, () => {
			cy.visit(page)
			cy.waitForReact()
			cy.get('main').should('not.be.empty')
		})
	}
})
