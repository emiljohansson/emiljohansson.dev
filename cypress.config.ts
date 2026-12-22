import { readdirSync } from 'fs'
import { defineConfig } from 'cypress'

// Finds every page in apps/next, so new pages are checked without listing them
function findPages(dir: string, route = ''): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		if (entry.isDirectory())
			return findPages(`${dir}/${entry.name}`, `${route}/${entry.name}`)
		return entry.name === 'page.tsx' ? [route || '/'] : []
	})
}

export default defineConfig({
	e2e: {
		baseUrl: 'http://localhost:3000',
		env: { pages: findPages('apps/next/src/app') },
	},
})
