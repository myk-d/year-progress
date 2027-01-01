import { parseScale, type TimeScale } from './scale';

export type EmbedTheme = 'auto' | 'light' | 'dark';
export type EmbedVariant = 'card' | 'compact';

export interface EmbedConfig {
	scale: TimeScale;
	theme: EmbedTheme;
	variant: EmbedVariant;
	transparent: boolean;
}

export const EMBED_THEMES: readonly EmbedTheme[] = ['auto', 'light', 'dark'];
export const EMBED_VARIANTS: readonly EmbedVariant[] = ['card', 'compact'];

export const DEFAULT_EMBED_CONFIG: EmbedConfig = {
	scale: 'year',
	theme: 'auto',
	variant: 'card',
	transparent: false,
};

const SCALE_LABELS: Record<TimeScale, string> = {
	year: 'Year',
	month: 'Month',
	week: 'Week',
	day: 'Day',
};

export function isEmbedPath(pathname: string): boolean {
	return /^\/embed\/?$/i.test(pathname);
}

export function isEmbedTheme(value: unknown): value is EmbedTheme {
	return typeof value === 'string' && (EMBED_THEMES as readonly string[]).includes(value);
}

export function isEmbedVariant(value: unknown): value is EmbedVariant {
	return typeof value === 'string' && (EMBED_VARIANTS as readonly string[]).includes(value);
}

export function parseEmbedConfig(search: string): EmbedConfig {
	const params = new URLSearchParams(search);
	const rawTheme = params.get('theme')?.toLowerCase();
	const rawVariant = params.get('variant')?.toLowerCase();
	const rawBg = params.get('bg')?.toLowerCase();

	return {
		scale: parseScale(search),
		theme: isEmbedTheme(rawTheme) ? rawTheme : DEFAULT_EMBED_CONFIG.theme,
		variant: isEmbedVariant(rawVariant) ? rawVariant : DEFAULT_EMBED_CONFIG.variant,
		transparent: rawBg === 'transparent',
	};
}

export function buildEmbedUrl(origin: string, config: EmbedConfig): string {
	const base = `${origin.replace(/\/+$/, '')}/embed`;
	const params = new URLSearchParams();

	if (config.scale !== DEFAULT_EMBED_CONFIG.scale) params.set('scale', config.scale);
	if (config.theme !== DEFAULT_EMBED_CONFIG.theme) params.set('theme', config.theme);
	if (config.variant !== DEFAULT_EMBED_CONFIG.variant) params.set('variant', config.variant);
	if (config.transparent) params.set('bg', 'transparent');

	const query = params.toString();
	return query ? `${base}?${query}` : base;
}

export function getEmbedHeight(variant: EmbedVariant): number {
	return variant === 'compact' ? 52 : 176;
}

export function buildIframeSnippet(origin: string, config: EmbedConfig): string {
	const src = buildEmbedUrl(origin, config);
	const height = getEmbedHeight(config.variant);
	const title = `Elapsed — ${SCALE_LABELS[config.scale]} Progress Widget`;

	return `<iframe src="${src}" title="${title}" width="100%" height="${height}" style="border:0;display:block;overflow:hidden;" loading="lazy"></iframe>`;
}
