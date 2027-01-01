import { describe, expect, it } from 'vitest';
import { formatPercentage, getScaleProgress, getYearProgress } from './progress';

describe('getYearProgress', () => {
	it('runs in a DST time zone', () => {
		expect(new Date(2027, 0, 1).getTimezoneOffset()).not.toBe(new Date(2027, 6, 1).getTimezoneOffset());
	});

	it('reports 365 days for a common year', () => {
		const result = getYearProgress(new Date(2027, 2, 1));

		expect(result).toMatchObject({ year: 2027, dayOfYear: 60, totalDays: 365, daysLeft: 305 });
	});

	it('reports 366 days for a leap year', () => {
		const result = getYearProgress(new Date(2028, 2, 1));

		expect(result).toMatchObject({ year: 2028, dayOfYear: 61, totalDays: 366, daysLeft: 305 });
	});

	it('starts at 0% on Jan 1 00:00:00', () => {
		expect(getYearProgress(new Date(2027, 0, 1, 0, 0, 0))).toEqual({
			year: 2027,
			percentage: 0,
			dayOfYear: 1,
			totalDays: 365,
			daysLeft: 364,
			dateLabel: '01 Jan 2027',
		});
	});

	it('is about half way in mid-year', () => {
		const result = getYearProgress(new Date(2027, 6, 2, 12, 0, 0));

		// DST moves the local clock by one hour, about 0.01% of a year.
		expect(Math.abs(result.percentage - 50)).toBeLessThan(0.02);
		expect(result).toMatchObject({ dayOfYear: 183, daysLeft: 182, dateLabel: '02 Jul 2027' });
	});

	it('is about 100% on Dec 31 23:59:59', () => {
		const result = getYearProgress(new Date(2027, 11, 31, 23, 59, 59));

		expect(result.percentage).toBeGreaterThan(99.9999);
		expect(result.percentage).toBeLessThan(100);
		expect(result).toMatchObject({ dayOfYear: 365, totalDays: 365, daysLeft: 0 });
	});

	it('ends a leap year on day 366', () => {
		const result = getYearProgress(new Date(2028, 11, 31, 23, 59, 59));

		expect(result).toMatchObject({ dayOfYear: 366, totalDays: 366, daysLeft: 0 });
	});

	it('changes with every millisecond', () => {
		const first = getYearProgress(new Date(2027, 4, 10, 8, 0, 0, 0));
		const next = getYearProgress(new Date(2027, 4, 10, 8, 0, 0, 1));

		expect(next.percentage).toBeGreaterThan(first.percentage);
	});

	it('counts calendar days around midnight while DST is active', () => {
		expect(getYearProgress(new Date(2027, 6, 1, 0, 30)).dayOfYear).toBe(182);
		expect(getYearProgress(new Date(2027, 5, 30, 23, 30)).dayOfYear).toBe(181);
	});

	it('uses three-letter month names', () => {
		const labels = Array.from({ length: 12 }, (_, month) => getYearProgress(new Date(2027, month, 5)).dateLabel);

		expect(labels).toEqual(
			['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(
				(month) => `05 ${month} 2027`,
			),
		);
	});
});

describe('formatPercentage', () => {
	it('always shows four decimals', () => {
		expect(formatPercentage(0)).toBe('0.0000');
		expect(formatPercentage(50)).toBe('50.0000');
	});

	it('truncates instead of rounding', () => {
		expect(formatPercentage(12.345678)).toBe('12.3456');
	});

	it('does not show 100% before the new year', () => {
		const { percentage } = getYearProgress(new Date(2027, 11, 31, 23, 59, 59, 999));

		expect(formatPercentage(percentage)).toBe('99.9999');
	});
});


describe('getScaleProgress', () => {
	it('returns year scale progress with quarter ticks', () => {
		const result = getScaleProgress('year', new Date(2027, 0, 1, 0, 0, 0));

		expect(result).toEqual({
			scale: 'year',
			label: '2027 Year Progress',
			percentage: 0,
			primaryMeta: '2027 · DAY 1 / 365',
			secondaryMeta: '01 Jan 2027 · 364D LEFT',
			ticks: ['Q1', 'Q2', 'Q3', 'Q4', '100%'],
		});
	});

	it('handles common and leap February for month scale', () => {
		const commonFeb = getScaleProgress('month', new Date(2027, 1, 15, 0, 0, 0));
		expect(commonFeb.percentage).toBeCloseTo((14 / 28) * 100, 5);
		expect(commonFeb.primaryMeta).toBe('FEB 2027 · DAY 15 / 28');
		expect(commonFeb.secondaryMeta).toBe('15 Feb 2027 · 13D LEFT');
		expect(commonFeb.ticks).toEqual(['W1', 'W2', 'W3', 'W4', '100%']);

		const leapFeb = getScaleProgress('month', new Date(2028, 1, 29, 0, 0, 0));
		expect(leapFeb.primaryMeta).toBe('FEB 2028 · DAY 29 / 29');
		expect(leapFeb.secondaryMeta).toBe('29 Feb 2028 · 0D LEFT');
	});

	it('computes ISO 8601 week progress starting on Monday', () => {
		// 2027-01-01 is Friday (ISO week 53 of 2026, day 5 of 7).
		const jan1 = getScaleProgress('week', new Date(2027, 0, 1, 0, 0, 0));
		expect(jan1.primaryMeta).toBe('WEEK 53 · DAY 5 / 7');
		expect(jan1.secondaryMeta).toBe('01 Jan 2027 · 2D LEFT');
		expect(jan1.percentage).toBeCloseTo((4 / 7) * 100, 5);
		expect(jan1.ticks).toEqual(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']);

		// 2027-01-04 is Monday 00:00:00 (ISO week 01, day 1 of 7, 0%).
		const mon = getScaleProgress('week', new Date(2027, 0, 4, 0, 0, 0));
		expect(mon.percentage).toBe(0);
		expect(mon.primaryMeta).toBe('WEEK 01 · DAY 1 / 7');
		expect(mon.secondaryMeta).toBe('04 Jan 2027 · 6D LEFT');

		// 2027-01-10 is Sunday 12:00:00 (day 7 of 7).
		const sun = getScaleProgress('week', new Date(2027, 0, 10, 12, 0, 0));
		expect(sun.primaryMeta).toBe('WEEK 01 · DAY 7 / 7');
		expect(sun.secondaryMeta).toBe('10 Jan 2027 · 0D LEFT');
		expect(sun.percentage).toBeCloseTo((6.5 / 7) * 100, 5);
	});

	it('computes day progress from midnight to midnight', () => {
		const midnight = getScaleProgress('day', new Date(2027, 0, 1, 0, 0, 0));
		expect(midnight.percentage).toBe(0);
		expect(midnight.primaryMeta).toBe('01 Jan 2027 · 00:00');
		expect(midnight.secondaryMeta).toBe('24H 00M LEFT');
		expect(midnight.ticks).toEqual(['00', '06', '12', '18', '24']);

		const noon = getScaleProgress('day', new Date(2027, 0, 1, 12, 0, 0));
		expect(noon.percentage).toBe(50);
		expect(noon.primaryMeta).toBe('01 Jan 2027 · 12:00');
		expect(noon.secondaryMeta).toBe('12H 00M LEFT');

		const endOfDay = getScaleProgress('day', new Date(2027, 0, 1, 23, 59, 59));
		expect(endOfDay.percentage).toBeGreaterThan(99.99);
		expect(endOfDay.percentage).toBeLessThan(100);
		expect(endOfDay.secondaryMeta).toBe('00H 00M LEFT');
	});
});


describe('formatPercentage precision & day clockFormat', () => {
	it('truncates to 0, 2, 4, and 6 decimal places without rounding up', () => {
		expect(formatPercentage(99.9999999, 0)).toBe('99');
		expect(formatPercentage(99.9999999, 2)).toBe('99.99');
		expect(formatPercentage(99.9999999, 4)).toBe('99.9999');
		expect(formatPercentage(99.9999999, 6)).toBe('99.999999');
		expect(formatPercentage(12.3456789, 2)).toBe('12.34');
	});

	it('formats day clock in 12h AM/PM when requested', () => {
		expect(getScaleProgress('day', new Date(2027, 0, 1, 0, 5), { clockFormat: '12h' }).primaryMeta).toBe(
			'01 Jan 2027 · 12:05 AM',
		);
		expect(getScaleProgress('day', new Date(2027, 0, 1, 12, 30), { clockFormat: '12h' }).primaryMeta).toBe(
			'01 Jan 2027 · 12:30 PM',
		);
		expect(getScaleProgress('day', new Date(2027, 0, 1, 15, 9), { clockFormat: '12h' }).primaryMeta).toBe(
			'01 Jan 2027 · 3:09 PM',
		);
	});
});
