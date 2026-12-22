'use client'

import { computed } from '@preact/signals-react'
import { getCurrentTime } from '@repo/lib/utils/date'
import { currentTime } from '@/lib/currentTime'

const hoursAndMinutes = computed(
	() => `${currentTime.hours.value}:${currentTime.minutes.value}`,
)

// The server doesn't know the visitor's time zone, so this runs in the browser
// before the page is drawn and replaces the server's time with the local one
const showLocalTime = `{
	const time = (${getCurrentTime})()
	const [clock, meridiem] = document.currentScript.parentElement.children
	clock.textContent = time.hours + ':' + time.minutes
	meridiem.textContent = time.meridiem
}`

export function CurrentTime() {
	return (
		<div>
			<span suppressHydrationWarning>{hoursAndMinutes}</span>
			<span
				className="text-3/6 mb-[-1.8%] leading-none"
				suppressHydrationWarning
			>
				{currentTime.meridiem}
			</span>
			<script
				// Only the server's HTML needs to run it. React warns about it otherwise
				type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
				suppressHydrationWarning
				dangerouslySetInnerHTML={{ __html: showLocalTime }}
			/>
		</div>
	)
}
