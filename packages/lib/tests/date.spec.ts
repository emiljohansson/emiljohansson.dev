import { getCurrentTime } from '../utils/date'

describe('getCurrentTime', () => {
	beforeEach(() => {
		jest.useFakeTimers()
	})

	afterEach(() => {
		jest.useRealTimers()
	})

	test.each([
		[0, 12, 'AM'],
		[1, 1, 'AM'],
		[2, 2, 'AM'],
		[3, 3, 'AM'],
		[4, 4, 'AM'],
		[5, 5, 'AM'],
		[6, 6, 'AM'],
		[7, 7, 'AM'],
		[8, 8, 'AM'],
		[9, 9, 'AM'],
		[10, 10, 'AM'],
		[11, 11, 'AM'],
		[12, 12, 'PM'],
		[13, 1, 'PM'],
		[14, 2, 'PM'],
		[15, 3, 'PM'],
		[16, 4, 'PM'],
		[17, 5, 'PM'],
		[18, 6, 'PM'],
		[19, 7, 'PM'],
		[20, 8, 'PM'],
		[21, 9, 'PM'],
		[22, 10, 'PM'],
		[23, 11, 'PM'],
	])('shows %i:30 as %i:30 %s', (hour, hours, meridiem) => {
		jest.setSystemTime(new Date(2024, 0, 15, hour, 30))

		expect(getCurrentTime()).toEqual({ hours, minutes: 30, meridiem })
	})
})
