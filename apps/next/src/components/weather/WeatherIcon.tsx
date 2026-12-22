import type { Condition } from '@/app/weather/types'
import {
	Sun,
	Moon,
	Wind,
	Cloud,
	CloudRain,
	CloudSnow,
	CloudHail,
	Tornado,
	LucideIcon,
} from 'lucide-react'

const conditionsToIcon: Record<Condition, LucideIcon> = {
	Clear: Sun,
	Sunny: Sun,
	'Partly cloudy': Cloud,
	Cloudy: Cloud,
	Overcast: Cloud,
	Mist: Cloud,
	Fog: Cloud,
	Drizzle: CloudRain,
	Rain: CloudRain,
	Thunderstorms: CloudRain,
	Snow: CloudSnow,
	Hail: CloudHail,
	Sleet: Cloud,
	Tornado: Tornado,
	Hurricane: Wind,
	Blizzard: CloudSnow,
	Dust: Wind,
	Sand: Wind,
	'Volcanic ash': Cloud,
}

const hex = {
	blue: '#4CBFD9',
	yellow: '#FFE168',
}
const colors: Partial<Record<Condition, string>> = {
	Clear: hex.yellow,
	Sunny: hex.yellow,
	Rain: hex.blue,
	Cloudy: hex.blue,
	Overcast: hex.blue,
}

// The weather API has more conditions than the ones listed above,
// like "Light rain shower" and "Patchy snow nearby"
function guessIcon(condition: string) {
	if (/snow|blizzard/i.test(condition)) return CloudSnow
	if (/rain|drizzle|thunder/i.test(condition)) return CloudRain
	return Cloud
}

export function WeatherIcon({
	condition,
	size = 'small',
	night = false,
}: {
	condition: Condition
	size?: 'small' | 'large'
	night?: boolean
}) {
	const Icon =
		night && condition === 'Clear'
			? Moon
			: conditionsToIcon[condition || 'Clear'] ?? guessIcon(condition)
	const color = colors[condition] || 'currentColor'
	const fontSize = size === 'small' ? 22 : 40

	return <Icon size={fontSize} strokeWidth={1.75} color={color} />
}
