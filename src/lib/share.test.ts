import { describe, expect, it } from 'vitest';
import { buildShareText } from './share';

describe('buildShareText', () => {
	it('formats a clean single-line summary with URL', () => {
		const text = buildShareText(
			{ label: '2027 Year Progress', primaryMeta: '2027 · DAY 1 / 365' },
			'0.1742',
			'https://year-progresss.web.app/',
		);
		expect(text).toBe(
			'Elapsed · 2027 Year Progress: 0.1742% (2027 · DAY 1 / 365) — https://year-progresss.web.app/',
		);
	});
});
