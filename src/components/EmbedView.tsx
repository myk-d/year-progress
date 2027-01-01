import { useEffect, useMemo } from 'react';
import { useNow } from '../hooks/useNow';
import { parseEmbedConfig } from '../lib/embed';
import { formatPercentage, getScaleProgress } from '../lib/progress';
import { SCALE_TITLES } from '../lib/scale';
import { EmbedWidget } from './EmbedWidget';

export function EmbedView() {
	const now = useNow();
	const config = useMemo(() => parseEmbedConfig(window.location.search), []);
	const progress = getScaleProgress(config.scale, now);
	const formattedPercentage = formatPercentage(progress.percentage);

	useEffect(() => {
		document.title = SCALE_TITLES[config.scale];
	}, [config.scale]);

	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle('embed-transparent', config.transparent);

		const applyTheme = (isDark: boolean) => {
			root.classList.toggle('dark', isDark);
		};

		if (config.theme === 'dark') {
			applyTheme(true);
			return;
		}
		if (config.theme === 'light') {
			applyTheme(false);
			return;
		}

		const media = window.matchMedia?.('(prefers-color-scheme: dark)');
		applyTheme(media?.matches ?? false);
		if (!media) return;

		const onChange = (event: MediaQueryListEvent) => applyTheme(event.matches);
		media.addEventListener('change', onChange);
		return () => media.removeEventListener('change', onChange);
	}, [config.theme, config.transparent]);

	return (
		<main className="w-full p-0 m-0">
			<EmbedWidget
				progress={progress}
				formattedPercentage={formattedPercentage}
				variant={config.variant}
				transparent={config.transparent}
			/>
		</main>
	);
}
