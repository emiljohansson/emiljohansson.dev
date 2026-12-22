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
	}
	current: {
		temp_f: number
		temp_c: number
		condition: {
			text: Condition
		}
	}
}

export type Error = {
	error: {
		code: number
		message: string
	}
}
