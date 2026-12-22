'use client'

import { useEffect, useState } from 'react'
import { currentTime } from '@/lib/currentTime'

export function CurrentTime() {
	// The server doesn't know the visitor's time zone, so wait for the browser
	const [mounted, setMounted] = useState(false)
	useEffect(() => setMounted(true), [])

	if (!mounted) return <div>--:--</div>

	return (
		<div>
			{currentTime.hours}:{currentTime.minutes}
			<span className="text-3/6 mb-[-1.8%] leading-none">
				{currentTime.meridiem}
			</span>
		</div>
	)
}
