import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'elapsed-theme';

export function isTheme(value: unknown): value is Theme {
	return value === 'light' || value === 'dark';
}

export function resolveInitialTheme(stored: string | null, prefersDark: boolean): Theme {
	if (isTheme(stored)) return stored;
	return prefersDark ? 'dark' : 'light';
}

export function readStoredTheme(storage?: Pick<Storage, 'getItem'> | null): Theme | null {
	try {
		const target = storage === undefined ? window.localStorage : storage;
		if (!target) return null;
		const value = target.getItem(THEME_STORAGE_KEY);
		return isTheme(value) ? value : null;
	} catch {
		return null;
	}
}

export function writeStoredTheme(theme: Theme, storage?: Pick<Storage, 'setItem'> | null): void {
	try {
		const target = storage === undefined ? window.localStorage : storage;
		target?.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Ignore storage errors (e.g. private browsing or sandboxed iframes).
	}
}

function getSystemPrefersDark(): boolean {
	try {
		return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
	} catch {
		return false;
	}
}

export function useTheme() {
	const [theme, setTheme] = useState<Theme>(() =>
		resolveInitialTheme(readStoredTheme(), getSystemPrefersDark()),
	);

	useEffect(() => {
		document.documentElement.classList.toggle('dark', theme === 'dark');
	}, [theme]);

	useEffect(() => {
		const media = window.matchMedia?.('(prefers-color-scheme: dark)');
		if (!media) return;
		const handleChange = (event: MediaQueryListEvent) => {
			if (!readStoredTheme()) {
				setTheme(event.matches ? 'dark' : 'light');
			}
		};
		media.addEventListener('change', handleChange);
		return () => media.removeEventListener('change', handleChange);
	}, []);

	const toggleTheme = () => {
		setTheme((prev) => {
			const next: Theme = prev === 'dark' ? 'light' : 'dark';
			writeStoredTheme(next);
			return next;
		});
	};

	return { theme, toggleTheme };
}
