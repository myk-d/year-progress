import { useCallback, useEffect, useState } from 'react';
import { getScaleUrl, parseScale, SCALE_TITLES, type TimeScale } from '../lib/scale';

function readScaleFromLocation(): TimeScale {
	try {
		return parseScale(window.location.search);
	} catch {
		return 'year';
	}
}

export function useScale() {
	const [scale, setScaleState] = useState<TimeScale>(readScaleFromLocation);

	useEffect(() => {
		document.title = SCALE_TITLES[scale];
	}, [scale]);

	useEffect(() => {
		const handlePopState = () => setScaleState(readScaleFromLocation());
		window.addEventListener('popstate', handlePopState);
		return () => window.removeEventListener('popstate', handlePopState);
	}, []);

	const setScale = useCallback((next: TimeScale) => {
		setScaleState(next);
		try {
			const nextUrl = getScaleUrl(next, window.location.pathname, window.location.search);
			window.history.replaceState(null, '', nextUrl);
		} catch {
			// Ignore history API errors in restricted contexts.
		}
	}, []);

	return { scale, setScale };
}
