/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
import 'cypress-axe'

Cypress.Commands.add('injectAxe', () => {
	const fileName = './node_modules/axe-core/axe.min.js'
	cy.readFile(fileName).then((source) => {
		return cy.window({ log: false }).then((window) => {
			window.eval(source)
		})
	})
})

declare global {
	namespace Cypress {
		interface Chainable {
			waitForClock(): Chainable<void>
		}
	}
}

// The clock only shows a time once React is running, so the page is ready to use
Cypress.Commands.add('waitForClock', () => {
	cy.contains('nav a[href="/current-time"]', /\d+:\d\d/)
})
