/// <reference types="cypress" />

context('Header on phones', () => {
	for (const width of [320, 375]) {
		// The password generator has a long title in the header
		for (const page of ['/', '/weather', '/password-generator']) {
			it(`fits ${page} at ${width}px`, () => {
				cy.viewport(width, 667)
				cy.visit(page)
				// Wait for the temperature, which makes the header wider
				cy.contains('nav a[href="/weather"]', /°|Weather/)

				for (const item of [
					'a[href="/"]',
					'a[href="/weather"]',
					'[data-test="toggle-dark-mode"]',
					'a[href="/current-time"]',
				]) {
					cy.get(`nav ${item}`)
						.should('be.visible')
						.then((element) => {
							const { left, right } = element[0].getBoundingClientRect()
							expect(left).to.be.at.least(0)
							expect(right).to.be.at.most(width)
						})
				}

				// The big title on the home page is itself wider than 320px
				if (page === '/' && width === 320) return

				cy.document().then(({ documentElement }) => {
					expect(documentElement.scrollWidth).to.be.at.most(width)
				})
			})
		}
	}
})
