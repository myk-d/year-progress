import { describe, expect, it, vi } from 'vitest';
import {
	DEFAULT_SETTINGS,
	parseSettings,
	readSettings,
	SETTINGS_STORAGE_KEY,
	writeSettings,
} from './settings';

describe('display settings helpers', () => {
	it('parses valid settings and falls back per field on invalid input', () => {
		expect(parseSettings(null)).toEqual(DEFAULT_SETTINGS);
		expect(parseSettings('not-json')).toEqual(DEFAULT_SETTINGS);
		expect(parseSettings(JSON.stringify({ decimals: 2, clockFormat: '12h' }))).toEqual({
			decimals: 2,
			clockFormat: '12h',
		});
		expect(parseSettings(JSON.stringify({ decimals: 3, clockFormat: '12h' }))).toEqual({
			decimals: 4,
			clockFormat: '12h',
		});
		expect(parseSettings(JSON.stringify({ decimals: 0, clockFormat: 'invalid' }))).toEqual({
			decimals: 0,
			clockFormat: '24h',
		});
	});

	it('reads and writes safely when storage throws or is unavailable', () => {
		const getItem = vi.fn().mockReturnValue(JSON.stringify({ decimals: 6, clockFormat: '12h' }));
		expect(readSettings({ getItem })).toEqual({ decimals: 6, clockFormat: '12h' });
		expect(getItem).toHaveBeenCalledWith(SETTINGS_STORAGE_KEY);

		expect(
			readSettings({
				getItem: () => {
					throw new Error('SecurityError');
				},
			}),
		).toEqual(DEFAULT_SETTINGS);
		expect(readSettings(null)).toEqual(DEFAULT_SETTINGS);

		const setItem = vi.fn();
		writeSettings({ decimals: 2, clockFormat: '24h' }, { setItem });
		expect(setItem).toHaveBeenCalledWith(
			SETTINGS_STORAGE_KEY,
			JSON.stringify({ decimals: 2, clockFormat: '24h' }),
		);

		expect(() =>
			writeSettings(DEFAULT_SETTINGS, {
				setItem: () => {
					throw new Error('QuotaExceededError');
				},
			}),
		).not.toThrow();
	});
});
