const lettersPattern = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const numericPattern = '0123456789'
const symbolsPattern = ',._?-:]&*#~}$>(<)@^|{%!+='

export function classNames(...args: (string | { [key: string]: boolean })[]) {
	const classes: string[] = []
	for (const arg of args) {
		if (typeof arg === 'string') {
			classes.push(arg)
		} else {
			for (const key in arg) {
				if (arg[key]) {
					classes.push(key)
				}
			}
		}
	}
	return classes.join(' ')
}

export async function copyToClipboard(value: string) {
	try {
		await navigator.clipboard.writeText(value)
	} catch (error) {
		console.error('failed to copy:', error)
	}
}

export const uniqueId = (() => {
	let id = -1
	return () => '' + ++id
})()

export function randomString(props?: {
	length?: number
	letters?: boolean
	numeric?: boolean
	symbols?: boolean
}) {
	const { length, letters, numeric, symbols } = {
		length: 10,
		letters: true,
		numeric: false,
		symbols: false,
		...props,
	}
	const pattern = [
		letters && lettersPattern,
		numeric && numericPattern,
		symbols && symbolsPattern,
	]
		.filter((v) => !!v)
		.join('')
	let value = ''
	if (!pattern) return value

	while (value.length < length) {
		value += pattern[randomIndex(pattern.length)]
	}

	return value
}

// Returns a random whole number from 0 up to, but not including, max (at most 256).
// A random byte has 256 values. With 87 characters, 0-173 is two full rounds,
// but 174-255 is not a full one, so it would favor the first characters.
// Bytes from that last part are thrown away.
function randomIndex(max: number) {
	const limit = 256 - (256 % max)
	const bytes = new Uint8Array(1)
	do {
		crypto.getRandomValues(bytes)
	} while (bytes[0] >= limit)
	return bytes[0] % max
}
