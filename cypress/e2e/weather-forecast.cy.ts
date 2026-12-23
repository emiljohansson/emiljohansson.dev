/// <reference types="cypress" />

const dates = ['2026-12-22', '2026-12-23', '2026-12-24']

// The city is in Tokyo's time zone, so its clock differs from the test computer's
const toEpoch = (time: string) =>
	Date.parse(`${time.replace(' ', 'T')}:00+09:00`) / 1000

// Each hour's temperature is the hour itself, plus 30 for each later day
function weatherAt(localtime: string) {
	return {
		location: {
			name: 'Testville',
			localtime,
			localtime_epoch: toEpoch(localtime),
		},
		current: { temp_c: 5, temp_f: 41, condition: { text: 'Sunny' } },
		forecast: {
			forecastday: dates.map((date, day) => ({
				date,
				day: {
					maxtemp_c: 90.6 + day,
					mintemp_c: -70.4 - day,
					daily_chance_of_rain: 20 + day,
					daily_chance_of_snow: 0,
					condition: { text: 'Light rain' },
				},
				hour: Array.from({ length: 24 }, (_, hour) => {
					const time = `${date} ${String(hour).padStart(2, '0')}:00`
					return {
						time,
						time_epoch: toEpoch(time),
						temp_c: hour + day * 30,
						is_day: hour > 6 && hour < 18 ? 1 : 0,
						chance_of_rain: hour + 50,
						chance_of_snow: 0,
						condition: { text: hour > 6 && hour < 18 ? 'Sunny' : 'Clear' },
					}
				}),
			})),
		},
	}
}

const items = (heading: string) =>
	cy.contains('h2', heading).parent('section').find('li')

function checkHourLabels(labels: string[]) {
	items('Next 12 hours')
		.find('time')
		.should(($times) => {
			expect($times.toArray().map((time) => time.innerText)).to.deep.equal(
				labels,
			)
		})
}

context('Weather forecast', () => {
	it('shows the next 12 hours in the city’s own time', () => {
		cy.intercept('/api/weather', weatherAt('2026-12-22 09:15'))
		cy.visit('/weather')
		checkHourLabels([
			'10 AM',
			'11 AM',
			'12 PM',
			'1 PM',
			'2 PM',
			'3 PM',
			'4 PM',
			'5 PM',
			'6 PM',
			'7 PM',
			'8 PM',
			'9 PM',
		])
		items('Next 12 hours')
			.first()
			.should('contain', '10°')
			.and('contain', '60% chance of rain')
			.and('contain', 'Sunny')
			.find('svg')
			.should('exist')
	})

	it('shows every day the provider returns', () => {
		cy.intercept('/api/weather', weatherAt('2026-12-22 09:15'))
		cy.visit('/weather')
		items('Coming days').should('have.length', 3)
		items('Coming days').eq(0).should('contain', 'Today')
		items('Coming days').eq(1).should('contain', 'Tomorrow')
		items('Coming days')
			.eq(2)
			.should('contain', 'Thursday')
			.and('contain', 'High 93°')
			.and('contain', 'Low -72°')
			.and('contain', '22% chance of rain')
			.and('contain', 'Light rain')
			.find('svg')
			.should('exist')
	})

	it('shows the chance of snow when snow is likelier than rain', () => {
		const weather = weatherAt('2026-12-22 09:15')
		const [today, tomorrow] = weather.forecast.forecastday
		Object.assign(today.hour[10], { chance_of_rain: 0, chance_of_snow: 56 })
		Object.assign(today.hour[11], { chance_of_rain: 40, chance_of_snow: 30 })
		Object.assign(today.day, {
			daily_chance_of_rain: 10,
			daily_chance_of_snow: 87,
		})
		Object.assign(tomorrow.day, {
			daily_chance_of_rain: 65,
			daily_chance_of_snow: 25,
		})
		cy.intercept('/api/weather', weather)
		cy.visit('/weather')
		items('Next 12 hours')
			.eq(0)
			.should('contain', '56% chance of snow')
			.and('not.contain', 'rain')
		items('Next 12 hours')
			.eq(1)
			.should('contain', '40% chance of rain')
			.and('not.contain', 'snow')
		items('Coming days')
			.eq(0)
			.should('contain', '87% chance of snow')
			.and('not.contain', '% chance of rain')
		items('Coming days')
			.eq(1)
			.should('contain', '65% chance of rain')
			.and('not.contain', 'snow')
	})

	it('continues into tomorrow late in the evening', () => {
		cy.intercept('/api/weather', weatherAt('2026-12-22 22:30'))
		cy.visit('/weather')
		checkHourLabels([
			'11 PM',
			'12 AM',
			'1 AM',
			'2 AM',
			'3 AM',
			'4 AM',
			'5 AM',
			'6 AM',
			'7 AM',
			'8 AM',
			'9 AM',
			'10 AM',
		])
		items('Next 12 hours').eq(0).should('contain', '23°')
		items('Next 12 hours').eq(1).should('contain', '30°')
	})

	it('updates the forecast when the city changes', () => {
		cy.intercept('/api/weather', weatherAt('2026-12-22 09:15'))
		cy.visit('/weather')
		items('Coming days').first().should('contain', 'High 91°')
		cy.get('main input[name="location"]').clear().type('London{enter}')
		items('Coming days').first().should('not.contain', 'High 91°')
		items('Coming days').should('have.length.at.least', 1)
		items('Next 12 hours').should('have.length', 12)
	})

	it('says when the weather is unavailable', () => {
		cy.intercept('/api/weather', {
			error: { code: 0, message: 'Weather is unavailable' },
		})
		cy.visit('/weather')
		cy.contains('main p', 'Weather unavailable')
		cy.contains('nav a[href="/weather"]', 'Weather')
		cy.contains('h2', 'Next 12 hours').should('not.exist')
		cy.get('main input[name="location"]').should('be.visible')
	})

	it('validate accessibility', () => {
		cy.intercept('/api/weather', weatherAt('2026-12-22 09:15'))
		cy.visit('/weather')
		items('Coming days').should('have.length', 3)
		cy.injectAxe()
		cy.validateA11y()
	})
})
