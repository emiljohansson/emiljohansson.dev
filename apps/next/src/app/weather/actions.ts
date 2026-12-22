'use server'

import type { Data, Error } from './types'
import { cookies } from 'next/headers'
import { fetchWeather } from './fetchWeather'

export async function updateLocation(
	formData: FormData,
): Promise<Data | Error> {
	const cookieStore = await cookies()
	const location = formData.get('location') as string
	const data = await fetchWeather(location)

	if (formData.get('save') && !('error' in data)) {
		cookieStore.set('location', location)
	}
	return data
}
