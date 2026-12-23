'use client'

import { CurrentTime } from '@/components/current-time/CurrentTime'
import Link from 'next/link'
import { buttonVariants } from '@repo/ui/button'

export function CurrentTimeWidget() {
	return (
		<Link
			href="/current-time"
			className={`flex items-center max-sm:!px-2 ${buttonVariants({
				variant: 'ghost',
			})}`}
		>
			<CurrentTime />
		</Link>
	)
}
