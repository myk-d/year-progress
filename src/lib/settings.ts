export type Decimals = 0 | 2 | 4 | 6;
export type ClockFormat = '24h' | '12h';

export interface DisplaySettings {
	decimals: Decimals;
	clockFormat: ClockFormat;
}

export const DECIMALS_OPTIONS: readonly Decimals[] = [0, 2, 4, 6];
export const CLOCK_FORMAT_OPTIONS: readonly ClockFormat[] = ['24h', '12h'];
export const SETTINGS_STORAGE_KEY = 'elapsed-settings';

export const DEFAULT_SETTINGS: DisplaySettings = {
	decimals: 4,
	clockFormat: '24h',
};

export function isDecimals(value: unknown): value is Decimals {
	return typeof value === 'number' && (DECIMALS_OPTIONS as readonly number[]).includes(value);
}

export function isClockFormat(value: unknown): value is ClockFormat {
	return typeof value === 'string' && (CLOCK_FORMAT_OPTIONS as readonly string[]).includes(value);
}

export function parseSettings(raw: string | null): DisplaySettings {
	if (!raw) return DEFAULT_SETTINGS;
	try {
		const parsed = JSON.parse(raw) as Record<string, unknown> | null;
		if (!parsed || typeof parsed !== 'object') return DEFAULT_SETTINGS;
		return {
			decimals: isDecimals(parsed.decimals) ? parsed.decimals : DEFAULT_SETTINGS.decimals,
			clockFormat: isClockFormat(parsed.clockFormat)
				? parsed.clockFormat
				: DEFAULT_SETTINGS.clockFormat,
		};
	} catch {
		return DEFAULT_SETTINGS;
	}
}

export function readSettings(storage?: Pick<Storage, 'getItem'> | null): DisplaySettings {
	try {
		const target = storage === undefined ? window.localStorage : storage;
		if (!target) return DEFAULT_SETTINGS;
		return parseSettings(target.getItem(SETTINGS_STORAGE_KEY));
	} catch {
		return DEFAULT_SETTINGS;
	}
}

export function writeSettings(
	settings: DisplaySettings,
	storage?: Pick<Storage, 'setItem'> | null,
): void {
	try {
		const target = storage === undefined ? window.localStorage : storage;
		target?.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
	} catch {
		// Ignore storage errors in private browsing or sandboxed iframes.
	}
}
