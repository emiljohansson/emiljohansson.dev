export function getCurrentTime() {
	const date = new Date()
	const hours = date.getHours()
	const minutes = date.getMinutes()
	const isPm = hours >= 12
	const meridiem = isPm ? 'PM' : 'AM'
	const meridiemHours = hours % 12 || 12
	return {
		hours: meridiemHours,
		minutes: minutes < 10 ? '0' + minutes : minutes,
		meridiem,
	}
}
