/// <reference types="cypress" />

context('Weather errors', () => {
	it('keeps the page working when the weather is unavailable', () => {
		cy.intercept('/api/weather', {
			error: { code: 1006, message: 'No matching location found.' },
		})
		cy.visit('/')
		cy.contains('nav a[href="/weather"]', 'Weather')
		cy.get('main').should('not.be.empty')
	})

	it('does not remember a city that does not exist', () => {
		cy.visit('/weather')
		cy.get('main input[name="location"]').should('not.have.value', '')
		cy.get('main input[name="location"]').clear().type('zzzzqqqq{enter}')
		cy.contains('No matching location found.')
		cy.getCookie('location').should('not.exist')
	})
})
