import { useEffect, useState } from 'react';
import { EmbedPanel } from './components/EmbedPanel';
import { EmbedView } from './components/EmbedView';
import { Header } from './components/Header';
import { ProgressReadout } from './components/ProgressReadout';
import { SettingsPanel } from './components/SettingsPanel';
import { useNow } from './hooks/useNow';
import { useScale } from './hooks/useScale';
import { useSettings } from './hooks/useSettings';
import { useTheme } from './hooks/useTheme';
import { isEmbedPath } from './lib/embed';
import { formatPercentage, getScaleProgress } from './lib/progress';
import { buildShareText, copyToClipboard } from './lib/share';
import { downloadProgressPng } from './lib/snapshot';

type ActivePanel = 'none' | 'settings' | 'embed';

function MainApp() {
	const now = useNow();
	const { scale, setScale } = useScale();
	const { theme, toggleTheme } = useTheme();
	const { settings, setDecimals, setClockFormat } = useSettings();

	const [activePanel, setActivePanel] = useState<ActivePanel>('none');
	const [shareCopied, setShareCopied] = useState(false);
	const [pngSaved, setPngSaved] = useState(false);

	useEffect(() => {
		if (!shareCopied) return;
		const timer = setTimeout(() => setShareCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [shareCopied]);

	useEffect(() => {
		if (!pngSaved) return;
		const timer = setTimeout(() => setPngSaved(false), 2000);
		return () => clearTimeout(timer);
	}, [pngSaved]);

	const progress = getScaleProgress(scale, now, { clockFormat: settings.clockFormat });
	const formattedPercentage = formatPercentage(progress.percentage, settings.decimals);

	const handleShare = async () => {
		const url = window.location.href;
		const text = buildShareText(progress, formattedPercentage, url);
		try {
			if (typeof navigator.share === 'function') {
				await navigator.share({ title: document.title, text, url });
				return;
			}
		} catch (error) {
			if (error instanceof DOMException && error.name === 'AbortError') return;
		}
		if (await copyToClipboard(text)) {
			setShareCopied(true);
		}
	};

	const handleSavePng = () => {
		if (downloadProgressPng(progress, formattedPercentage, theme, now)) {
			setPngSaved(true);
		}
	};

	const togglePanel = (panel: Exclude<ActivePanel, 'none'>) => {
		setActivePanel((prev) => (prev === panel ? 'none' : panel));
	};

	const actionBtnClass =
		'inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] font-mono-tabular text-xs uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]';

	return (
		<div className="min-h-svh flex flex-col items-center justify-center px-4 py-8">
			<div
				className="w-full max-w-[680px] rounded-[4px] border transition-colors duration-200"
				style={{
					backgroundColor: 'var(--surface)',
					borderColor: 'var(--line)',
				}}
			>
				<Header
					activeScale={scale}
					onSelectScale={setScale}
					theme={theme}
					onToggleTheme={toggleTheme}
				/>
				<main>
					<ProgressReadout
						label={progress.label}
						percentage={progress.percentage}
						formattedPercentage={formattedPercentage}
						primaryMeta={progress.primaryMeta}
						secondaryMeta={progress.secondaryMeta}
						ticks={progress.ticks}
					/>
				</main>
			</div>

			<div className="w-full max-w-[680px] mt-3">
				<div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
					<button
						type="button"
						onClick={handleShare}
						className={`${actionBtnClass} ${
							shareCopied
								? 'text-[var(--accent)]'
								: 'text-[var(--muted)] hover:text-[var(--ink)]'
						}`}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.75"
							strokeLinecap="square"
							aria-hidden="true"
						>
							<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
							<polyline points="16 6 12 2 8 6" />
							<line x1="12" y1="2" x2="12" y2="15" />
						</svg>
						<span>{shareCopied ? 'Copied' : 'Share'}</span>
					</button>

					<button
						type="button"
						onClick={handleSavePng}
						className={`${actionBtnClass} ${
							pngSaved
								? 'text-[var(--accent)]'
								: 'text-[var(--muted)] hover:text-[var(--ink)]'
						}`}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.75"
							strokeLinecap="square"
							aria-hidden="true"
						>
							<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
							<polyline points="7 10 12 15 17 10" />
							<line x1="12" y1="15" x2="12" y2="3" />
						</svg>
						<span>{pngSaved ? 'Saved' : 'Save PNG'}</span>
					</button>

					<button
						type="button"
						aria-expanded={activePanel === 'settings'}
						aria-controls="settings-panel"
						onClick={() => togglePanel('settings')}
						className={`${actionBtnClass} ${
							activePanel === 'settings'
								? 'text-[var(--ink)] font-semibold'
								: 'text-[var(--muted)] hover:text-[var(--ink)]'
						}`}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.75"
							strokeLinecap="square"
							aria-hidden="true"
						>
							<line x1="4" y1="21" x2="4" y2="14" />
							<line x1="4" y1="10" x2="4" y2="3" />
							<line x1="12" y1="21" x2="12" y2="12" />
							<line x1="12" y1="8" x2="12" y2="3" />
							<line x1="20" y1="21" x2="20" y2="16" />
							<line x1="20" y1="12" x2="20" y2="3" />
							<line x1="2" y1="14" x2="6" y2="14" />
							<line x1="10" y1="8" x2="14" y2="8" />
							<line x1="18" y1="16" x2="22" y2="16" />
						</svg>
						<span>Settings</span>
					</button>

					<button
						type="button"
						aria-expanded={activePanel === 'embed'}
						aria-controls="embed-builder-panel"
						onClick={() => togglePanel('embed')}
						className={`${actionBtnClass} ${
							activePanel === 'embed'
								? 'text-[var(--ink)] font-semibold'
								: 'text-[var(--muted)] hover:text-[var(--ink)]'
						}`}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.75"
							strokeLinecap="square"
							aria-hidden="true"
						>
							<polyline points="8 6 2 12 8 18" />
							<polyline points="16 6 22 12 16 18" />
						</svg>
						<span>Embed widget</span>
					</button>
				</div>

				{activePanel === 'settings' && (
					<SettingsPanel
						settings={settings}
						onChangeDecimals={setDecimals}
						onChangeClockFormat={setClockFormat}
					/>
				)}

				{activePanel === 'embed' && (
					<EmbedPanel currentScale={scale} appTheme={theme} now={now} />
				)}
			</div>
		</div>
	);
}

function App() {
	if (isEmbedPath(window.location.pathname)) {
		return <EmbedView />;
	}
	return <MainApp />;
}

export default App;
