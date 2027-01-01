import type { TimeScale } from './scale';
import type { ClockFormat, Decimals } from './settings';

export type { TimeScale };

export interface ScaleProgressOptions {
	clockFormat?: ClockFormat;
}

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

export interface ScaleProgress {
	scale: TimeScale;
	label: string;
	/** Share of the interval elapsed, 0–100, unrounded. */
	percentage: number;
	primaryMeta: string;
	secondaryMeta: string;
	ticks: string[];
}

// Fixed table: Intl with en-GB returns "Sept".
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MS_PER_DAY = 86_400_000;
const MS_PER_MINUTE = 60_000;

const pad2 = (value: number) => String(value).padStart(2, '0');

function formatDateLabel(year: number, month: number, date: number): string {
	return `${pad2(date)} ${MONTHS[month]} ${year}`;
}

function getIsoWeekNumber(year: number, month: number, date: number): number {
	const utcDate = new Date(Date.UTC(year, month, date));
	const isoDay = utcDate.getUTCDay() || 7;
	utcDate.setUTCDate(utcDate.getUTCDate() + 4 - isoDay);
	const isoYearStart = Date.UTC(utcDate.getUTCFullYear(), 0, 1);
	return Math.ceil(((utcDate.getTime() - isoYearStart) / MS_PER_DAY + 1) / 7);
}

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
		dateLabel: formatDateLabel(year, month, date),
	};
}

function getMonthScaleProgress(now: Date): ScaleProgress {
	const year = now.getFullYear();
	const month = now.getMonth();
	const date = now.getDate();

	const start = new Date(year, month, 1).getTime();
	const end = new Date(year, month + 1, 1).getTime();
	const totalDays = (Date.UTC(year, month + 1, 1) - Date.UTC(year, month, 1)) / MS_PER_DAY;
	const daysLeft = totalDays - date;
	const dateLabel = formatDateLabel(year, month, date);

	return {
		scale: 'month',
		label: `${MONTHS[month]} ${year} Month Progress`,
		percentage: ((now.getTime() - start) / (end - start)) * 100,
		primaryMeta: `${MONTHS[month].toUpperCase()} ${year} · DAY ${date} / ${totalDays}`,
		secondaryMeta: `${dateLabel} · ${daysLeft}D LEFT`,
		ticks: ['W1', 'W2', 'W3', 'W4', '100%'],
	};
}

function getWeekScaleProgress(now: Date): ScaleProgress {
	const year = now.getFullYear();
	const month = now.getMonth();
	const date = now.getDate();

	// ISO 8601 week: Monday = 1 .. Sunday = 7.
	const dayOfWeek = ((now.getDay() + 6) % 7) + 1;
	const mondayDate = date - (dayOfWeek - 1);
	const start = new Date(year, month, mondayDate).getTime();
	const end = new Date(year, month, mondayDate + 7).getTime();
	const weekLabel = pad2(getIsoWeekNumber(year, month, date));
	const daysLeft = 7 - dayOfWeek;
	const dateLabel = formatDateLabel(year, month, date);

	return {
		scale: 'week',
		label: `Week ${weekLabel} Progress`,
		percentage: ((now.getTime() - start) / (end - start)) * 100,
		primaryMeta: `WEEK ${weekLabel} · DAY ${dayOfWeek} / 7`,
		secondaryMeta: `${dateLabel} · ${daysLeft}D LEFT`,
		ticks: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
	};
}

function formatClockTime(hours: number, minutes: number, clockFormat: ClockFormat): string {
	if (clockFormat === '12h') {
		const period = hours >= 12 ? 'PM' : 'AM';
		const hour12 = hours % 12 || 12;
		return `${hour12}:${pad2(minutes)} ${period}`;
	}
	return `${pad2(hours)}:${pad2(minutes)}`;
}

function getDayScaleProgress(now: Date, clockFormat: ClockFormat = '24h'): ScaleProgress {
	const year = now.getFullYear();
	const month = now.getMonth();
	const date = now.getDate();

	const start = new Date(year, month, date).getTime();
	const end = new Date(year, month, date + 1).getTime();
	const remainingMs = Math.max(0, end - now.getTime());
	const totalMinutesLeft = Math.floor(remainingMs / MS_PER_MINUTE);
	const hoursLeft = Math.floor(totalMinutesLeft / 60);
	const minutesLeft = totalMinutesLeft % 60;
	const dateLabel = formatDateLabel(year, month, date);
	const timeLabel = formatClockTime(now.getHours(), now.getMinutes(), clockFormat);

	return {
		scale: 'day',
		label: 'Day Progress',
		percentage: ((now.getTime() - start) / (end - start)) * 100,
		primaryMeta: `${dateLabel} · ${timeLabel}`,
		secondaryMeta: `${pad2(hoursLeft)}H ${pad2(minutesLeft)}M LEFT`,
		ticks: ['00', '06', '12', '18', '24'],
	};
}

export function getScaleProgress(
	scale: TimeScale,
	now: Date,
	options?: ScaleProgressOptions,
): ScaleProgress {
	switch (scale) {
		case 'month':
			return getMonthScaleProgress(now);
		case 'week':
			return getWeekScaleProgress(now);
		case 'day':
			return getDayScaleProgress(now, options?.clockFormat ?? '24h');
		case 'year':
		default: {
			const { year, percentage, dayOfYear, totalDays, daysLeft, dateLabel } = getYearProgress(now);
			return {
				scale: 'year',
				label: `${year} Year Progress`,
				percentage,
				primaryMeta: `${year} · DAY ${dayOfYear} / ${totalDays}`,
				secondaryMeta: `${dateLabel} · ${daysLeft}D LEFT`,
				ticks: ['Q1', 'Q2', 'Q3', 'Q4', '100%'],
			};
		}
	}
}

/** Truncated to `decimals` places, so 100 never shows before the interval ends. */
export function formatPercentage(value: number, decimals: Decimals = 4): string {
	const factor = 10 ** decimals;
	return (Math.floor(value * factor) / factor).toFixed(decimals);
}
