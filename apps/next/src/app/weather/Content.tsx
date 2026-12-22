'use client'

import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@repo/ui/button'
import { Input } from '@/components/ui/input'
import { updateLocation } from './actions'
import { WeatherIcon } from '@/components/weather/WeatherIcon'
import { Forecast } from '@/components/weather/Forecast'
import { useWeather, updateWeatherData } from '@/hooks/useWeather'

export function Content() {
	const data = useWeather()
	const [location, setLocation] = useState('')
	const [errorMessage, setErrorMessage] = useState('')

	async function onSubmit(formData: FormData) {
		console.log('on submit')

		setErrorMessage('')
		const data = await updateLocation(formData)

		if ('error' in data) {
			setErrorMessage(data.error.message)
			return
		}
		updateWeatherData(data)
	}

	useEffect(() => {
		if (!data || data === 'unavailable') return
		setLocation(data.location.name)
	}, [data])

	return (
		<div className="flex flex-col gap-4 w-full max-w-md px-4 my-6">
			<section className="flex flex-col">
				<div className="z-20">
					<form action={onSubmit} className="relative">
						<input type="hidden" name="save" value="true" />
						<Input
							name="location"
							value={location}
							placeholder="Location"
							className="pr-11"
							onChange={(event) => setLocation(event.currentTarget.value)}
						/>
						<Button
							variant="ghost"
							aria-label="Show weather"
							size={null}
							className="absolute right-2 top-1/2 transform -translate-y-1/2 w-7 h-7"
						>
							<ChevronRight />
						</Button>
					</form>
					{errorMessage && (
						<p className="text-error text-sm pl-3 py-2">{errorMessage}</p>
					)}
				</div>
				{data && data !== 'unavailable' && (
					<div className="flex gap-2 border border-input rounded-b-md px-3 py-2 pt-3 -mt-[5px] z-10">
						<div>
							<WeatherIcon condition={data.current.condition.text} />
						</div>
						<div>
							{data.current.temp_c}°C / {data.current.temp_f}°F
						</div>
					</div>
				)}
			</section>
			{data === 'unavailable' && <p>Weather unavailable</p>}
			{data && data !== 'unavailable' && <Forecast data={data} />}
		</div>
	)
}
