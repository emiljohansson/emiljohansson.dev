import type { Data, Error } from './types'

// The free plan at weatherapi.com gives three days, today included
const forecastDays = '3'

export async function fetchWeather(location: string): Promise<Data | Error> {
	const params = new URLSearchParams({
		key: process.env.WEATHER_API_KEY ?? '',
		q: location,
		days: forecastDays,
		aqi: 'no',
		alerts: 'no',
	})

	try {
		const response = await fetch(
			`https://api.weatherapi.com/v1/forecast.json?${params}`,
			{ cache: 'no-store' },
		)
		return (await response.json()) as Data | Error
	} catch {
		return { error: { code: 0, message: 'Weather is unavailable' } }
	}
}
