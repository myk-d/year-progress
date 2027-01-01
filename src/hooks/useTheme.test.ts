import { describe, expect, it, vi } from 'vitest';
import {
	isTheme,
	readStoredTheme,
	resolveInitialTheme,
	THEME_STORAGE_KEY,
	writeStoredTheme,
} from './useTheme';

describe('useTheme helpers', () => {
	it('validates theme values strictly', () => {
		expect(isTheme('light')).toBe(true);
		expect(isTheme('dark')).toBe(true);
		expect(isTheme('system')).toBe(false);
		expect(isTheme(null)).toBe(false);
		expect(isTheme(undefined)).toBe(false);
	});

	it('prefers stored theme over system preference', () => {
		expect(resolveInitialTheme('dark', false)).toBe('dark');
		expect(resolveInitialTheme('light', true)).toBe('light');
	});

	it('falls back to system preference when stored value is missing or invalid', () => {
		expect(resolveInitialTheme(null, true)).toBe('dark');
		expect(resolveInitialTheme(null, false)).toBe('light');
		expect(resolveInitialTheme('invalid', true)).toBe('dark');
		expect(resolveInitialTheme('', false)).toBe('light');
	});

	it('reads stored theme safely and handles storage errors', () => {
		const getItem = vi.fn().mockReturnValue('dark');
		expect(readStoredTheme({ getItem })).toBe('dark');
		expect(getItem).toHaveBeenCalledWith(THEME_STORAGE_KEY);

		const throwingStorage = {
			getItem: () => {
				throw new Error('SecurityError');
			},
		};
		expect(readStoredTheme(throwingStorage)).toBeNull();
		expect(readStoredTheme(null)).toBeNull();
	});

	it('writes stored theme safely and ignores storage errors', () => {
		const setItem = vi.fn();
		writeStoredTheme('dark', { setItem });
		expect(setItem).toHaveBeenCalledWith(THEME_STORAGE_KEY, 'dark');

		const throwingStorage = {
			setItem: () => {
				throw new Error('QuotaExceededError');
			},
		};
		expect(() => writeStoredTheme('light', throwingStorage)).not.toThrow();
		expect(() => writeStoredTheme('light', null)).not.toThrow();
	});
});
