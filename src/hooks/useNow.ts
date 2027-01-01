import { useEffect, useState } from 'react';

export function useNow(intervalMs = 1000): Date {
	const [now, setNow] = useState(() => new Date());

	useEffect(() => {
		const tick = () => setNow(new Date());
		// Background tabs throttle timers, so refresh as soon as the tab is shown again.
		const handleVisibilityChange = () => {
			if (document.visibilityState === 'visible') tick();
		};

		const timer = setInterval(tick, intervalMs);
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => {
			clearInterval(timer);
			document.removeEventListener('visibilitychange', handleVisibilityChange);
		};
	}, [intervalMs]);

	return now;
}
