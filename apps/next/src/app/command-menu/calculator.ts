import { Calculator } from 'lucide-react'
import { copyToClipboard } from '@repo/lib/utils/string'
import type { MenuCommand } from './types'

export const calculator: MenuCommand = (query) => {
	const answer = calculate(query)
	if (answer === null) return []

	return [
		{
			title: answer,
			Icon: Calculator,
			select() {
				copyToClipboard(answer)
			},
		},
	]
}

// Numbers are kept as fractions of whole numbers, so 0.1 is 1/10.
// That way 0.1+0.2 is exactly 0.3, and not 0.30000000000000004.
type Fraction = { top: bigint; bottom: bigint }

const ZERO = BigInt(0)
const MAX_LENGTH = 200

// Returns null when the text is not a finished calculation
function calculate(text: string): string | null {
	if (text.length > MAX_LENGTH) return null
	try {
		return format(parse(text))
	} catch {
		return null
	}
}

// Each function below reads one part of the calculation. A sum is made of
// products, and a product is made of values, so * and / go before + and -.
function parse(text: string): Fraction {
	// '2 * (1.5+3)' becomes ['2', '*', '(', '1.5', '+', '3', ')']
	const tokens: string[] = text.match(/\d*\.?\d+|\S/g) ?? []
	let position = 0
	let hasOperator = false

	function readSum(): Fraction {
		let left = readProduct()
		while (tokens[position] === '+' || tokens[position] === '-') {
			const operator = tokens[position++]
			const right = readProduct()
			const a = left.top * right.bottom
			const b = right.top * left.bottom
			left = {
				top: operator === '+' ? a + b : a - b,
				bottom: left.bottom * right.bottom,
			}
			hasOperator = true
		}
		return left
	}

	function readProduct(): Fraction {
		let left = readValue()
		while (tokens[position] === '*' || tokens[position] === '/') {
			const operator = tokens[position++]
			const right = readValue()
			if (operator === '*') {
				left = {
					top: left.top * right.top,
					bottom: left.bottom * right.bottom,
				}
			} else {
				if (right.top === ZERO) throw new Error('Division by zero')
				left = {
					top: left.top * right.bottom,
					bottom: left.bottom * right.top,
				}
			}
			hasOperator = true
		}
		return left
	}

	function readValue(): Fraction {
		const token = tokens[position++]
		if (token === '-') {
			const { top, bottom } = readValue()
			return { top: -top, bottom }
		}
		if (token === '(') {
			const value = readSum()
			if (tokens[position++] !== ')') throw new Error('Missing )')
			return value
		}
		return toFraction(token)
	}

	const result = readSum()
	if (position < tokens.length) throw new Error('Unexpected text at the end')
	if (!hasOperator) throw new Error('Only a number')
	return result
}

// '1.25' becomes 125/100
function toFraction(token = ''): Fraction {
	if (!/\d/.test(token)) throw new Error('Expected a number')
	const [whole, decimals = ''] = token.split('.')
	return {
		top: BigInt(whole + decimals),
		bottom: BigInt('1' + '0'.repeat(decimals.length)),
	}
}

function format({ top, bottom }: Fraction): string {
	if (top % bottom === ZERO) return String(top / bottom)
	return new Intl.NumberFormat('en-US', {
		maximumSignificantDigits: 15,
		useGrouping: false,
	}).format(Number(top) / Number(bottom))
}
