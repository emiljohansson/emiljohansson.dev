import { KeyRound } from 'lucide-react'
import { copyToClipboard, randomString } from '@repo/lib/utils/string'
import type { MenuCommand } from './types'

export const password: MenuCommand = (query) => {
	const search = query.trim().toLowerCase()
	if (search.length < 4 || !'password'.startsWith(search)) return []

	return [
		{
			title: 'Copy a new password',
			Icon: KeyRound,
			select() {
				copyToClipboard(createPassword())
			},
		},
	]
}

// About 1 in 11 random strings has no number, so try again until every kind
// of character is there
function createPassword(): string {
	const value = randomString({ length: 20, numeric: true, symbols: true })
	const isComplete = [/[a-z]/i, /[0-9]/, /[^a-z0-9]/i].every((kind) =>
		kind.test(value),
	)
	return isComplete ? value : createPassword()
}
