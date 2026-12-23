'use client'

import { CurrentTime } from '@/components/current-time/CurrentTime'
import Link from 'next/link'
import { buttonVariants } from '@repo/ui/button'

export function CurrentTimeWidget() {
	return (
		<Link
			href="/current-time"
			className={`flex items-center px-2 sm:px-4 ${buttonVariants({
				variant: 'ghost',
			})}`}
		>
			<CurrentTime />
		</Link>
	)
}
