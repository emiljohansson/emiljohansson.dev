import type { Action, MenuCommand } from './types'
import { calculator } from './calculator'
import { password } from './password'

// To add a command, write it in its own file and list it here
const commands: MenuCommand[] = [calculator, password]

export function getResults(query: string, actions: Action[]): Action[] {
	const search = query.toLowerCase()

	return [
		...commands.flatMap((command) => command(query)),
		...actions.filter(({ title }) => title!.toLowerCase().includes(search)),
	]
}
