import { describe, expect, it } from 'vitest';
import { getScaleUrl, isTimeScale, parseScale } from './scale';

describe('scale helpers', () => {
	it('validates supported time scales strictly', () => {
		expect(isTimeScale('year')).toBe(true);
		expect(isTimeScale('month')).toBe(true);
		expect(isTimeScale('week')).toBe(true);
		expect(isTimeScale('day')).toBe(true);
		expect(isTimeScale('hour')).toBe(false);
		expect(isTimeScale('')).toBe(false);
		expect(isTimeScale(null)).toBe(false);
	});

	it('parses valid scale query params case-insensitively', () => {
		expect(parseScale('?scale=month')).toBe('month');
		expect(parseScale('?scale=WEEK')).toBe('week');
		expect(parseScale('?foo=1&scale=day')).toBe('day');
		expect(parseScale('?scale=year')).toBe('year');
	});

	it('falls back to year when scale is missing or invalid', () => {
		expect(parseScale('')).toBe('year');
		expect(parseScale('?scale=invalid')).toBe('year');
		expect(parseScale('?other=1')).toBe('year');
	});

	it('builds clean URLs, omitting scale for year and preserving other params', () => {
		expect(getScaleUrl('year', '/', '')).toBe('/');
		expect(getScaleUrl('year', '/', '?scale=month')).toBe('/');
		expect(getScaleUrl('year', '/', '?scale=month&foo=1')).toBe('/?foo=1');
		expect(getScaleUrl('month', '/', '')).toBe('/?scale=month');
		expect(getScaleUrl('day', '/', '?scale=week&foo=1')).toBe('/?scale=day&foo=1');
	});
});
