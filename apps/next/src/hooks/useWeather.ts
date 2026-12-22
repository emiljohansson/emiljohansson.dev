import type { Data, Error } from '@/app/weather/types'
import { useEffect, useState } from 'react'
import { signal } from '@preact/signals-core'

type Weather = Data | 'unavailable'

const weather = signal<Weather>()

let initialized = false

async function initWeather() {
	if (initialized) return
	initialized = true
	try {
		const response = await fetch('/api/weather')
		const data = (await response.json()) as Data | Error
		weather.value = 'error' in data ? 'unavailable' : data
	} catch {
		weather.value = 'unavailable'
	}
}

export function useWeather() {
	const [data, setData] = useState<Weather>()

	useEffect(() => {
		weather.subscribe((data) => {
			console.log('in weather widget', data)

			if (!data) return
			setData(data)
		})
		initWeather()
	}, [])

	return data
}

export function updateWeatherData(newData: Data) {
	weather.value = newData
}
