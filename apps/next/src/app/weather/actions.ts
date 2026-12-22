'use server'

import type { Data, Error } from './types'
import { cookies } from 'next/headers'

export async function updateLocation(
	formData: FormData,
): Promise<Data | Error> {
	const cookieStore = await cookies()
	const location = formData.get('location')

	try {
		const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${location}&aqi=no`
		const response = await fetch(url)
		const data = (await response.json()) as Data | Error
		if (formData.get('save') && !('error' in data)) {
			cookieStore.set('location', location as string)
		}
		return data
	} catch {
		return { error: { code: 0, message: 'Weather is unavailable' } }
	}
}
