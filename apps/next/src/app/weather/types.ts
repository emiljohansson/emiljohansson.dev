export type Condition =
	| 'Clear'
	| 'Sunny'
	| 'Partly cloudy'
	| 'Cloudy'
	| 'Overcast'
	| 'Mist'
	| 'Fog'
	| 'Drizzle'
	| 'Rain'
	| 'Thunderstorms'
	| 'Snow'
	| 'Hail'
	| 'Sleet'
	| 'Tornado'
	| 'Hurricane'
	| 'Blizzard'
	| 'Dust'
	| 'Sand'
	| 'Volcanic ash'

export type Data = {
	location: {
		name: string
		localtime: string
		localtime_epoch: number
	}
	current: {
		temp_f: number
		temp_c: number
		condition: {
			text: Condition
		}
	}
	forecast: {
		forecastday: ForecastDay[]
	}
}

export type ForecastDay = {
	date: string
	day: {
		maxtemp_c: number
		mintemp_c: number
		daily_chance_of_rain: number
		daily_chance_of_snow: number
		condition: {
			text: Condition
		}
	}
	hour: {
		time: string
		time_epoch: number
		temp_c: number
		is_day: number
		chance_of_rain: number
		chance_of_snow: number
		condition: {
			text: Condition
		}
	}[]
}

export type Error = {
	error: {
		code: number
		message: string
	}
}
