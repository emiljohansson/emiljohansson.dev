import type { Data } from '@/app/weather/types'
import { WeatherIcon } from './WeatherIcon'

const cardStyle = 'rounded-md p-4 bg-white dark:bg-black shadow-sm'
const headingStyle = 'text-sm font-medium mb-3'
const mutedStyle = 'text-gray-600 dark:text-gray-400 text-xs'

// Times from the API look like "2026-12-22 23:00", in the city's own time.
// They are read as text, so the visitor's time zone cannot change them.
function getDate(time: string) {
	return time.slice(0, 10)
}

function formatHour(time: string) {
	const hour = Number(time.slice(11, 13))
	return `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`
}

function formatDay(date: string, today: string) {
	const daysAhead = (Date.parse(date) - Date.parse(today)) / 86_400_000
	if (daysAhead === 0) return 'Today'
	if (daysAhead === 1) return 'Tomorrow'
	return new Date(date).toLocaleDateString('en', {
		weekday: 'long',
		timeZone: 'UTC',
	})
}

// Shows only the likelier of the two, and rain when they are equal
function ChanceOfRainOrSnow({ rain, snow }: { rain: number; snow: number }) {
	return (
		<span className={mutedStyle}>
			{Math.max(rain, snow)}% <span className="sr-only">chance of </span>
			{snow > rain ? 'snow' : 'rain'}
		</span>
	)
}

export function Forecast({ data }: { data: Data }) {
	const { location, forecast } = data
	const today = getDate(location.localtime)
	const hours = forecast.forecastday
		.flatMap((day) => day.hour)
		.filter((hour) => hour.time_epoch > location.localtime_epoch)
		.slice(0, 12)

	return (
		<>
			<section className={cardStyle} aria-labelledby="hours-heading">
				<h2 id="hours-heading" className={headingStyle}>
					Next 12 hours
				</h2>
				<ol className="grid grid-cols-4 sm:grid-cols-6 gap-y-4">
					{hours.map((hour) => (
						<li
							key={hour.time_epoch}
							className="flex flex-col items-center gap-1 text-sm"
						>
							<time dateTime={hour.time}>{formatHour(hour.time)}</time>
							<WeatherIcon
								condition={hour.condition.text}
								night={!hour.is_day}
							/>
							<span className="sr-only">{hour.condition.text}</span>
							<span>{Math.round(hour.temp_c)}°</span>
							<ChanceOfRainOrSnow
								rain={hour.chance_of_rain}
								snow={hour.chance_of_snow}
							/>
						</li>
					))}
				</ol>
			</section>

			<section className={cardStyle} aria-labelledby="days-heading">
				<h2 id="days-heading" className={headingStyle}>
					Coming days
				</h2>
				<ul className="grid gap-3">
					{forecast.forecastday.map(({ date, day }) => (
						<li
							key={date}
							className="grid grid-cols-[1fr_auto_4rem_5rem] items-center gap-2 text-sm"
						>
							<time dateTime={date}>{formatDay(date, today)}</time>
							<span>
								<WeatherIcon condition={day.condition.text} />
								<span className="sr-only">{day.condition.text}</span>
							</span>
							<span className="text-right">
								<ChanceOfRainOrSnow
									rain={day.daily_chance_of_rain}
									snow={day.daily_chance_of_snow}
								/>
							</span>
							<span className="text-right">
								<span className="sr-only">High </span>
								{Math.round(day.maxtemp_c)}°{' '}
								<span className="text-gray-600 dark:text-gray-400">
									<span className="sr-only">Low </span>
									{Math.round(day.mintemp_c)}°
								</span>
							</span>
						</li>
					))}
				</ul>
			</section>
		</>
	)
}
