import { describe, expect, it } from 'vitest';
import {
	buildEmbedUrl,
	buildIframeSnippet,
	DEFAULT_EMBED_CONFIG,
	getEmbedHeight,
	isEmbedPath,
	parseEmbedConfig,
} from './embed';

describe('embed helpers', () => {
	it('matches /embed and /embed/ paths only', () => {
		expect(isEmbedPath('/embed')).toBe(true);
		expect(isEmbedPath('/embed/')).toBe(true);
		expect(isEmbedPath('/EMBED')).toBe(true);
		expect(isEmbedPath('/')).toBe(false);
		expect(isEmbedPath('/embed/other')).toBe(false);
	});

	it('parses valid embed query params and falls back to defaults on invalid values', () => {
		expect(parseEmbedConfig('')).toEqual(DEFAULT_EMBED_CONFIG);
		expect(parseEmbedConfig('?scale=bad&theme=neon&variant=huge&bg=red')).toEqual(
			DEFAULT_EMBED_CONFIG,
		);
		expect(parseEmbedConfig('?scale=month&theme=dark&variant=compact&bg=transparent')).toEqual({
			scale: 'month',
			theme: 'dark',
			variant: 'compact',
			transparent: true,
		});
		expect(parseEmbedConfig('?scale=DAY&theme=LIGHT&variant=CARD&bg=TRANSPARENT')).toEqual({
			scale: 'day',
			theme: 'light',
			variant: 'card',
			transparent: true,
		});
	});

	it('serializes embed URLs cleanly, omitting default parameters', () => {
		expect(buildEmbedUrl('https://year-progresss.web.app', DEFAULT_EMBED_CONFIG)).toBe(
			'https://year-progresss.web.app/embed',
		);
		expect(
			buildEmbedUrl('https://year-progresss.web.app/', {
				scale: 'week',
				theme: 'dark',
				variant: 'compact',
				transparent: true,
			}),
		).toBe('https://year-progresss.web.app/embed?scale=week&theme=dark&variant=compact&bg=transparent');
	});

	it('builds iframe snippets with variant-appropriate height and title', () => {
		expect(getEmbedHeight('card')).toBe(176);
		expect(getEmbedHeight('compact')).toBe(52);

		const cardSnippet = buildIframeSnippet('https://year-progresss.web.app', DEFAULT_EMBED_CONFIG);
		expect(cardSnippet).toContain('src="https://year-progresss.web.app/embed"');
		expect(cardSnippet).toContain('title="Elapsed — Year Progress Widget"');
		expect(cardSnippet).toContain('height="176"');

		const compactSnippet = buildIframeSnippet('https://year-progresss.web.app', {
			scale: 'day',
			theme: 'light',
			variant: 'compact',
			transparent: true,
		});
		expect(compactSnippet).toContain(
			'src="https://year-progresss.web.app/embed?scale=day&theme=light&variant=compact&bg=transparent"',
		);
		expect(compactSnippet).toContain('title="Elapsed — Day Progress Widget"');
		expect(compactSnippet).toContain('height="52"');
	});
});
