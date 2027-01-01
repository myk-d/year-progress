export type TimeScale = 'year' | 'month' | 'week' | 'day';

export const TIME_SCALES: readonly TimeScale[] = ['year', 'month', 'week', 'day'];

export const SCALE_TITLES: Record<TimeScale, string> = {
	year: 'Elapsed — Year Progress',
	month: 'Elapsed — Month Progress',
	week: 'Elapsed — Week Progress',
	day: 'Elapsed — Day Progress',
};

export function isTimeScale(value: unknown): value is TimeScale {
	return typeof value === 'string' && (TIME_SCALES as readonly string[]).includes(value);
}

export function parseScale(search: string): TimeScale {
	const params = new URLSearchParams(search);
	const raw = params.get('scale')?.toLowerCase();
	return isTimeScale(raw) ? raw : 'year';
}

export function getScaleUrl(scale: TimeScale, pathname: string, search: string): string {
	const params = new URLSearchParams(search);
	if (scale === 'year') {
		params.delete('scale');
	} else {
		params.set('scale', scale);
	}
	const nextSearch = params.toString();
	return nextSearch ? `${pathname}?${nextSearch}` : pathname;
}
