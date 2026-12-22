import { cookies } from 'next/headers'
import { fetchWeather } from '@/app/weather/fetchWeather'

export async function GET(request: Request) {
	const cookieStore = await cookies()
	const newLocation = new URL(request.url).searchParams.get('location')
	const location = newLocation || cookieStore.get('location')?.value || 'Denver'
	console.log({
		newLocation,
		location,
	})

	const data = await fetchWeather(location)

	if (newLocation && !('error' in data)) {
		cookieStore.set('location', newLocation)
	}
	return Response.json(data)
}
