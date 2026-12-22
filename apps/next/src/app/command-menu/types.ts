import type { LucideIcon } from 'lucide-react'
import type { Tables } from '@/lib/database.types'

export type Action = Partial<Tables<'project'>> & {
	Icon: LucideIcon
	select: () => void
}

// Gets the typed text and returns its results, or an empty list if the text
// is not meant for this command
export type MenuCommand = (query: string) => Action[]
