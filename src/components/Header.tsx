import type { Theme } from '../hooks/useTheme';
import { TIME_SCALES, type TimeScale } from '../lib/scale';
import { ElapsedMark } from './ElapsedMark';

interface HeaderProps {
	activeScale: TimeScale;
	onSelectScale: (scale: TimeScale) => void;
	theme: Theme;
	onToggleTheme: () => void;
}

const GITHUB_URL = 'https://github.com/myk-d/year-progress';

function ScaleTabs({
	activeScale,
	onSelectScale,
	fullWidth = false,
}: {
	activeScale: TimeScale;
	onSelectScale: (scale: TimeScale) => void;
	fullWidth?: boolean;
}) {
	return (
		<div
			role="tablist"
			aria-label="Time scale"
			className={fullWidth ? 'grid grid-cols-4' : 'flex items-center gap-1'}
		>
			{TIME_SCALES.map((scale) => {
				const isActive = scale === activeScale;
				return (
					<button
						key={scale}
						type="button"
						role="tab"
						aria-selected={isActive}
						onClick={() => onSelectScale(scale)}
						className={`relative font-mono-tabular text-xs tracking-[0.12em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
							fullWidth ? 'py-2.5 text-center' : 'px-2 py-1 rounded-[2px]'
						} ${
							isActive
								? 'font-semibold text-[var(--ink)]'
								: 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
						}`}
					>
						{scale}
						{isActive && (
							<span
								aria-hidden="true"
								className={`absolute bottom-0 h-[2px] ${fullWidth ? 'inset-x-3' : 'inset-x-2'}`}
								style={{ backgroundColor: 'var(--accent)' }}
							/>
						)}
					</button>
				);
			})}
		</div>
	);
}

export function Header({ activeScale, onSelectScale, theme, onToggleTheme }: HeaderProps) {
	const isDark = theme === 'dark';

	return (
		<header className="border-b" style={{ borderColor: 'var(--line)' }}>
			<div className="flex items-center justify-between gap-4 px-5 py-3.5">
				<div className="flex items-center gap-2.5 min-w-0">
					<ElapsedMark className="w-[18px] h-[18px] shrink-0" />
					<span className="text-xs font-semibold tracking-[0.16em] uppercase">Elapsed</span>
				</div>

				<div className="flex items-center gap-3">
					<div className="hidden sm:block">
						<ScaleTabs activeScale={activeScale} onSelectScale={onSelectScale} />
					</div>

					<span
						aria-hidden="true"
						className="hidden sm:block h-3.5 w-px"
						style={{ backgroundColor: 'var(--line)' }}
					/>

					<button
						type="button"
						onClick={onToggleTheme}
						aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
						title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
						className="p-1.5 -m-1 rounded-[2px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
					>
						{isDark ? (
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.75"
								strokeLinecap="square"
								aria-hidden="true"
							>
								<circle cx="12" cy="12" r="4" />
								<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
							</svg>
						) : (
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.75"
								strokeLinecap="square"
								aria-hidden="true"
							>
								<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
							</svg>
						)}
					</button>

					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer"
						aria-label="View source on GitHub"
						title="View source on GitHub"
						className="p-1.5 -m-1 rounded-[2px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
						</svg>
					</a>
				</div>
			</div>

			<div className="sm:hidden border-t" style={{ borderColor: 'var(--line)' }}>
				<ScaleTabs activeScale={activeScale} onSelectScale={onSelectScale} fullWidth />
			</div>
		</header>
	);
}
