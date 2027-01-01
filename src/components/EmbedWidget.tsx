import type { ScaleProgress } from '../lib/progress';
import type { EmbedVariant } from '../lib/embed';
import { ElapsedMark } from './ElapsedMark';

interface EmbedWidgetProps {
	progress: ScaleProgress;
	formattedPercentage: string;
	variant: EmbedVariant;
	transparent: boolean;
	linkToApp?: boolean;
	className?: string;
}

export function EmbedWidget({
	progress,
	formattedPercentage,
	variant,
	transparent,
	linkToApp = true,
	className = '',
}: EmbedWidgetProps) {
	const clamped = Math.min(100, Math.max(0, progress.percentage));
	const [intPart, fracPart = '0000'] = formattedPercentage.split('.');
	const surfaceStyle = {
		backgroundColor: transparent ? 'transparent' : 'var(--surface)',
		borderColor: 'var(--line)',
		color: 'var(--ink)',
	};

	const brandMark = linkToApp ? (
		<a
			href="/"
			target="_blank"
			rel="noreferrer"
			aria-label="Open Elapsed"
			title="Open Elapsed"
			className="flex items-center gap-2 shrink-0 hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[2px]"
		>
			<ElapsedMark className="w-4 h-4 shrink-0" />
			<span className="text-[11px] font-semibold tracking-[0.16em] uppercase">Elapsed</span>
		</a>
	) : (
		<span className="flex items-center gap-2 shrink-0">
			<ElapsedMark className="w-4 h-4 shrink-0" />
			<span className="text-[11px] font-semibold tracking-[0.16em] uppercase">Elapsed</span>
		</span>
	);

	if (variant === 'compact') {
		const shortPct = (Math.floor(progress.percentage * 100) / 100).toFixed(2);
		return (
			<div
				className={`w-full rounded-[4px] border px-3.5 py-2.5 flex items-center gap-3 ${className}`}
				style={surfaceStyle}
			>
				{brandMark}

				<span
					aria-hidden="true"
					className="h-3 w-px shrink-0"
					style={{ backgroundColor: 'var(--line)' }}
				/>

				<span
					className="font-mono-tabular text-[11px] font-medium tracking-[0.12em] uppercase shrink-0"
					style={{ color: 'var(--muted)' }}
				>
					{progress.scale}
				</span>

				<div
					role="progressbar"
					aria-label={progress.label}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={Number(formattedPercentage)}
					aria-valuetext={`${formattedPercentage}%`}
					className="relative h-2 flex-1 min-w-[64px] rounded-[2px] overflow-hidden"
					style={{ backgroundColor: 'var(--track)' }}
				>
					<div
						className="h-full transition-[width] duration-300 ease-out"
						style={{ width: `${clamped}%`, backgroundColor: 'var(--ink)' }}
					/>
					<div
						aria-hidden="true"
						className="absolute top-0 bottom-0 w-[2px]"
						style={{
							left: `clamp(0px, calc(${clamped}% - 1px), calc(100% - 2px))`,
							backgroundColor: 'var(--accent)',
						}}
					/>
				</div>

				<span
					className="font-mono-tabular text-xs font-semibold shrink-0"
					style={{ color: 'var(--ink)' }}
				>
					{shortPct}%
				</span>
			</div>
		);
	}

	return (
		<div
			className={`w-full rounded-[4px] border px-4 py-3.5 ${className}`}
			style={surfaceStyle}
		>
			<div
				className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b"
				style={{ borderColor: 'var(--line)' }}
			>
				{brandMark}
				<span
					className="font-mono-tabular text-[11px] font-medium tracking-[0.12em] uppercase"
					style={{ color: 'var(--muted)' }}
				>
					{progress.scale}
				</span>
			</div>

			<div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
				<div className="flex items-baseline leading-none">
					<span className="font-mono-tabular text-3xl font-semibold tracking-tight">{intPart}</span>
					<span
						className="font-mono-tabular text-base font-normal"
						style={{ color: 'var(--muted)' }}
					>
						.{fracPart}%
					</span>
				</div>

				<div className="font-mono-tabular text-[11px] text-right uppercase tracking-[0.06em] leading-snug">
					<div className="font-medium" style={{ color: 'var(--ink)' }}>
						{progress.primaryMeta}
					</div>
					<div style={{ color: 'var(--muted)' }}>{progress.secondaryMeta}</div>
				</div>
			</div>

			<div
				role="progressbar"
				aria-label={progress.label}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Number(formattedPercentage)}
				aria-valuetext={`${formattedPercentage}%`}
				className="relative h-2.5 w-full rounded-[2px] overflow-hidden"
				style={{ backgroundColor: 'var(--track)' }}
			>
				<div
					className="h-full transition-[width] duration-300 ease-out"
					style={{ width: `${clamped}%`, backgroundColor: 'var(--ink)' }}
				/>
				<div
					aria-hidden="true"
					className="absolute top-0 bottom-0 w-[2px]"
					style={{
						left: `clamp(0px, calc(${clamped}% - 1px), calc(100% - 2px))`,
						backgroundColor: 'var(--accent)',
					}}
				/>
			</div>

			<div
				aria-hidden="true"
				className="flex justify-between mt-1.5 font-mono-tabular text-[10px] select-none"
				style={{ color: 'var(--muted)' }}
			>
				{progress.ticks.map((tick) => (
					<span key={tick}>{tick}</span>
				))}
			</div>
		</div>
	);
}
