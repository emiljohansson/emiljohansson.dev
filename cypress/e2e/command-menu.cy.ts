/// <reference types="cypress" />

context('Command menu', () => {
	const field = 'input[placeholder="Type a command or search..."]'
	const results = '[aria-selected]'

	function search(text: string) {
		cy.get(field).clear().type(text)
	}

	beforeEach(() => {
		cy.visit('/')
		cy.waitForReact()
		cy.window().then((window) => {
			cy.stub(window.navigator.clipboard, 'writeText').as('copy').resolves()
		})
		cy.contains('button', 'Command Menu').click()
	})

	it('ignores capitals when searching', () => {
		for (const text of ['W', 'w', 'WEATHER']) {
			search(text)
			cy.contains(results, 'Weather')
			cy.contains(results, 'Home').should('not.exist')
		}
	})

	it('shows the answer first', () => {
		const answers = {
			'12*7': '84',
			'2 + 3 * 4': '14',
			'(2 + 3) * 4': '20',
			'10 - 4 - 3': '3',
			'-5 + 2': '-3',
			'2 * -3': '-6',
			'7 / 2': '3.5',
			'.5 + 1.25': '1.75',
			'0.1 + 0.2': '0.3',
			'1 / 3': '0.333333333333333',
		}
		for (const [calculation, answer] of Object.entries(answers)) {
			search(calculation)
			cy.get(results).first().should('have.text', answer)
			cy.get(results).first().should('have.attr', 'aria-selected', 'true')
		}
	})

	it('copies the answer with Enter and closes', () => {
		search('12*7{enter}')
		cy.get('@copy').should('have.been.calledOnceWith', '84')
		cy.get(field).should('not.exist')

		// The old search is gone when the menu opens again
		cy.contains('button', 'Command Menu').click()
		cy.get(results).first().should('have.text', 'Home')
	})

	it('copies the answer with a click and closes', () => {
		search('12*7')
		cy.contains(results, '84').click()
		cy.get('@copy').should('have.been.calledOnceWith', '84')
		cy.get(field).should('not.exist')
	})

	it('shows no answer for invalid input', () => {
		const invalid = ['12*', '(1+2', '1+2)', '1/0', '1/(2-2)', '1 2', '1..2+1']
		for (const text of [...invalid, '42', '-42', '(42)', '2+a', 'hello']) {
			search(text)
			cy.contains('No results found.')
			cy.get(results).should('not.exist')
		}
	})

	it('offers a new password next to the generator page', () => {
		for (const text of ['pass', 'Passw', 'password', 'PASSWORD']) {
			search(text)
			cy.get(results).first().should('have.text', 'Copy a new password')
			cy.contains(results, 'Password Generator')
		}
		for (const text of ['pas', 'password g']) {
			search(text)
			cy.contains(results, 'Password Generator')
			cy.contains(results, 'Copy a new password').should('not.exist')
		}
	})

	it('copies a different password each time and closes', () => {
		search('password{enter}')
		cy.get(field).should('not.exist')

		cy.contains('button', 'Command Menu').click()
		search('password')
		cy.contains(results, 'Copy a new password').click()
		cy.get(field).should('not.exist')

		cy.get('@copy').should('have.been.calledTwice')
		cy.get('@copy').then((copy) => {
			const stub = copy as unknown as sinon.SinonStub
			const passwords = stub.args.map(([value]) => value as string)
			for (const password of passwords) {
				expect(password).to.match(/^[!-~]{20}$/)
				expect(password).to.match(/[a-z]/i)
				expect(password).to.match(/[0-9]/)
				expect(password).to.match(/[^a-z0-9]/i)
			}
			expect(passwords[0]).not.to.equal(passwords[1])
		})
	})
})
