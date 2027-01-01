export interface YearProgress {
	year: number;
	/** Share of the year elapsed, 0–100, unrounded. */
	percentage: number;
	/** 1-based calendar day. */
	dayOfYear: number;
	totalDays: number;
	/** Full days after today. */
	daysLeft: number;
	/** DD MMM YYYY */
	dateLabel: string;
}

// Fixed table: Intl with en-GB returns "Sept".
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MS_PER_DAY = 86_400_000;

export function getYearProgress(now: Date): YearProgress {
	const year = now.getFullYear();
	const month = now.getMonth();
	const date = now.getDate();

	const start = new Date(year, 0, 1).getTime();
	const end = new Date(year + 1, 0, 1).getTime();

	// Calendar dates in UTC: elapsed local time is off by an hour during DST.
	const yearStartUtc = Date.UTC(year, 0, 1);
	const dayOfYear = (Date.UTC(year, month, date) - yearStartUtc) / MS_PER_DAY + 1;
	const totalDays = (Date.UTC(year + 1, 0, 1) - yearStartUtc) / MS_PER_DAY;

	return {
		year,
		percentage: ((now.getTime() - start) / (end - start)) * 100,
		dayOfYear,
		totalDays,
		daysLeft: totalDays - dayOfYear,
		dateLabel: `${String(date).padStart(2, '0')} ${MONTHS[month]} ${year}`,
	};
}

/** Four decimals, truncated, so 100.0000 never shows before the new year. */
export function formatPercentage(value: number): string {
	return (Math.floor(value * 10_000) / 10_000).toFixed(4);
}
