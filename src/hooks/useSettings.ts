import { useCallback, useState } from 'react';
import {
	readSettings,
	writeSettings,
	type ClockFormat,
	type Decimals,
	type DisplaySettings,
} from '../lib/settings';

export function useSettings() {
	const [settings, setSettings] = useState<DisplaySettings>(() => readSettings());

	const update = useCallback((patch: Partial<DisplaySettings>) => {
		setSettings((prev) => {
			const next: DisplaySettings = { ...prev, ...patch };
			writeSettings(next);
			return next;
		});
	}, []);

	const setDecimals = useCallback((decimals: Decimals) => update({ decimals }), [update]);
	const setClockFormat = useCallback(
		(clockFormat: ClockFormat) => update({ clockFormat }),
		[update],
	);

	return { settings, setDecimals, setClockFormat };
}
