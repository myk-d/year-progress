interface ProgressReadoutProps {
	label: string;
	percentage: number;
	formattedPercentage: string;
	primaryMeta: string;
	secondaryMeta: string;
	ticks?: string[];
}

const DEFAULT_TICKS = ['Q1', 'Q2', 'Q3', 'Q4', '100%'];

export function ProgressReadout({
	label,
	percentage,
	formattedPercentage,
	primaryMeta,
	secondaryMeta,
	ticks = DEFAULT_TICKS,
}: ProgressReadoutProps) {
	const [intPart, fracPart] = formattedPercentage.split('.');
	const clamped = Math.min(100, Math.max(0, percentage));

	return (
		<section className="px-5 py-8 sm:px-8 sm:py-10" aria-label={label}>
			<div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-6">
				<div className="flex items-baseline leading-none">
					<span className="font-mono-tabular text-5xl sm:text-6xl font-semibold tracking-tight">
						{intPart}
					</span>
					<span
						className="font-mono-tabular text-2xl sm:text-3xl font-normal"
						style={{ color: 'var(--muted)' }}
					>
						{fracPart !== undefined ? `.${fracPart}%` : '%'}
					</span>
				</div>

				<div className="font-mono-tabular text-xs sm:text-right space-y-1 uppercase tracking-[0.06em]">
					<div className="font-medium" style={{ color: 'var(--ink)' }}>
						{primaryMeta}
					</div>
					<div style={{ color: 'var(--muted)' }}>{secondaryMeta}</div>
				</div>
			</div>

			<div>
				<div
					role="progressbar"
					aria-label={label}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={Number(formattedPercentage)}
					aria-valuetext={`${formattedPercentage}%`}
					className="relative h-3 w-full rounded-[2px] overflow-hidden"
					style={{ backgroundColor: 'var(--track)' }}
				>
					<div
						className="h-full transition-[width] duration-300 ease-out"
						style={{
							width: `${clamped}%`,
							backgroundColor: 'var(--ink)',
						}}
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
					className="flex justify-between mt-2 font-mono-tabular text-xs select-none"
					style={{ color: 'var(--muted)' }}
				>
					{ticks.map((tick) => (
						<span key={tick} className="flex flex-col items-center gap-1 first:items-start last:items-end">
							<span className="block w-px h-1.5" style={{ backgroundColor: 'var(--line)' }} />
							<span>{tick}</span>
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
