import { useEffect, useState } from 'react';
import type { Theme } from '../hooks/useTheme';
import {
	buildIframeSnippet,
	DEFAULT_EMBED_CONFIG,
	EMBED_THEMES,
	EMBED_VARIANTS,
	type EmbedConfig,
	type EmbedTheme,
	type EmbedVariant,
} from '../lib/embed';
import { formatPercentage, getScaleProgress } from '../lib/progress';
import { TIME_SCALES, type TimeScale } from '../lib/scale';
import { EmbedWidget } from './EmbedWidget';

interface EmbedPanelProps {
	currentScale: TimeScale;
	appTheme: Theme;
	now: Date;
}

const FALLBACK_ORIGIN = 'https://year-progresss.web.app';

function getOrigin(): string {
	try {
		return window.location.origin || FALLBACK_ORIGIN;
	} catch {
		return FALLBACK_ORIGIN;
	}
}

async function copyText(text: string): Promise<boolean> {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {
		// Fall through to legacy textarea copy.
	}

	try {
		const el = document.createElement('textarea');
		el.value = text;
		el.setAttribute('readonly', '');
		el.style.position = 'fixed';
		el.style.opacity = '0';
		document.body.appendChild(el);
		el.select();
		const ok = document.execCommand('copy');
		document.body.removeChild(el);
		return ok;
	} catch {
		return false;
	}
}

function OptionGroup<T extends string>({
	label,
	options,
	value,
	onChange,
}: {
	label: string;
	options: readonly { value: T; label: string }[];
	value: T;
	onChange: (next: T) => void;
}) {
	return (
		<div className="space-y-1.5">
			<div
				className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]"
				style={{ color: 'var(--muted)' }}
			>
				{label}
			</div>
			<div
				className="inline-flex flex-wrap rounded-[2px] border p-0.5 gap-0.5"
				style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
			>
				{options.map((opt) => {
					const active = opt.value === value;
					return (
						<button
							key={opt.value}
							type="button"
							aria-pressed={active}
							onClick={() => onChange(opt.value)}
							className={`px-2.5 py-1 rounded-[2px] font-mono-tabular text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
								active
									? 'font-semibold text-[var(--ink)]'
									: 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
							}`}
							style={active ? { backgroundColor: 'var(--surface)' } : undefined}
						>
							{opt.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}

export function EmbedPanel({ currentScale, appTheme, now }: EmbedPanelProps) {
	const [open, setOpen] = useState(false);
	const [config, setConfig] = useState<EmbedConfig>(() => ({
		...DEFAULT_EMBED_CONFIG,
		scale: currentScale,
	}));
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!open) {
			setConfig((prev) => ({ ...prev, scale: currentScale }));
		}
	}, [currentScale, open]);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	const origin = getOrigin();
	const snippet = buildIframeSnippet(origin, config);
	const previewProgress = getScaleProgress(config.scale, now);
	const previewFormatted = formatPercentage(previewProgress.percentage);
	const resolvedPreviewTheme: Theme = config.theme === 'auto' ? appTheme : config.theme;

	const handleCopy = async () => {
		if (await copyText(snippet)) {
			setCopied(true);
		}
	};

	return (
		<div className="w-full max-w-[680px] mt-3">
			<div className="flex justify-end">
				<button
					type="button"
					aria-expanded={open}
					aria-controls="embed-builder-panel"
					onClick={() => setOpen((prev) => !prev)}
					className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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

			{open && (
				<section
					id="embed-builder-panel"
					aria-label="Embed widget builder"
					className="mt-2 rounded-[4px] border p-5 space-y-5"
					style={{
						backgroundColor: 'var(--surface)',
						borderColor: 'var(--line)',
					}}
				>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<OptionGroup<TimeScale>
							label="Scale"
							value={config.scale}
							options={TIME_SCALES.map((s) => ({ value: s, label: s }))}
							onChange={(scale) => setConfig((prev) => ({ ...prev, scale }))}
						/>
						<OptionGroup<EmbedTheme>
							label="Theme"
							value={config.theme}
							options={EMBED_THEMES.map((t) => ({ value: t, label: t }))}
							onChange={(theme) => setConfig((prev) => ({ ...prev, theme }))}
						/>
						<OptionGroup<EmbedVariant>
							label="Variant"
							value={config.variant}
							options={EMBED_VARIANTS.map((v) => ({ value: v, label: v }))}
							onChange={(variant) => setConfig((prev) => ({ ...prev, variant }))}
						/>
						<OptionGroup<'solid' | 'transparent'>
							label="Background"
							value={config.transparent ? 'transparent' : 'solid'}
							options={[
								{ value: 'solid', label: 'Solid' },
								{ value: 'transparent', label: 'Transparent' },
							]}
							onChange={(bg) => setConfig((prev) => ({ ...prev, transparent: bg === 'transparent' }))}
						/>
					</div>

					<div className="space-y-1.5">
						<div
							className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]"
							style={{ color: 'var(--muted)' }}
						>
							Preview
						</div>
						<div
							className={`rounded-[4px] border p-4 ${
								resolvedPreviewTheme === 'dark' ? 'theme-dark' : 'theme-light'
							}`}
							style={{
								borderColor: 'var(--line)',
								backgroundColor: 'var(--bg)',
								backgroundImage: config.transparent
									? 'radial-gradient(var(--line) 1px, transparent 1px)'
									: undefined,
								backgroundSize: config.transparent ? '10px 10px' : undefined,
							}}
						>
							<EmbedWidget
								progress={previewProgress}
								formattedPercentage={previewFormatted}
								variant={config.variant}
								transparent={config.transparent}
								linkToApp={false}
							/>
						</div>
					</div>

					<div className="space-y-1.5">
						<div className="flex items-center justify-between gap-2">
							<span
								className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]"
								style={{ color: 'var(--muted)' }}
							>
								Iframe code
							</span>
							<button
								type="button"
								onClick={handleCopy}
								className="px-2.5 py-1 rounded-[2px] border font-mono-tabular text-[11px] uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
								style={{
									borderColor: copied ? 'var(--accent)' : 'var(--line)',
									color: copied ? 'var(--accent)' : 'var(--ink)',
									backgroundColor: 'var(--bg)',
								}}
							>
								{copied ? 'Copied' : 'Copy snippet'}
							</button>
						</div>
						<pre
							className="p-3 rounded-[2px] border font-mono-tabular text-xs overflow-x-auto whitespace-pre-wrap break-all select-all"
							style={{
								borderColor: 'var(--line)',
								backgroundColor: 'var(--bg)',
								color: 'var(--ink)',
							}}
						>
							{snippet}
						</pre>
					</div>
				</section>
			)}
		</div>
	);
}
