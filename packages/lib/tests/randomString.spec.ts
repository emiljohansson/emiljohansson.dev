import { randomString } from '../utils/string'

describe('randomString', () => {
	test('returns 10 letters by default', () => {
		expect(randomString()).toMatch(/^[a-zA-Z]{10}$/)
	})

	test('uses only the chosen characters', () => {
		expect(
			randomString({ length: 200, letters: false, numeric: true }),
		).toMatch(/^[0-9]{200}$/)
	})

	test('returns an empty string when there is nothing to choose from', () => {
		expect(randomString({ letters: false })).toBe('')
		expect(randomString({ length: 0 })).toBe('')
	})

	test('does not favor any character', () => {
		const length = 100000
		const value = randomString({ length, letters: false, numeric: true })
		for (const digit of '0123456789') {
			const count = value.split(digit).length - 1
			// Far wider than chance allows, so this does not fail at random
			expect(Math.abs(count - length / 10)).toBeLessThan(800)
		}
	})
})
