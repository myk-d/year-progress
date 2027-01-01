import { describe, expect, it } from 'vitest';
import { formatPercentage, getYearProgress } from './progress';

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
