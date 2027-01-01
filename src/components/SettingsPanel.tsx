import {
	CLOCK_FORMAT_OPTIONS,
	DECIMALS_OPTIONS,
	type ClockFormat,
	type Decimals,
	type DisplaySettings,
} from '../lib/settings';

interface SettingsPanelProps {
	settings: DisplaySettings;
	onChangeDecimals: (decimals: Decimals) => void;
	onChangeClockFormat: (format: ClockFormat) => void;
}

export function SettingsPanel({
	settings,
	onChangeDecimals,
	onChangeClockFormat,
}: SettingsPanelProps) {
	return (
		<section
			id="settings-panel"
			aria-label="Display settings"
			className="mt-2 rounded-[4px] border p-5"
			style={{
				backgroundColor: 'var(--surface)',
				borderColor: 'var(--line)',
			}}
		>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<div className="space-y-1.5">
					<div
						className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]"
						style={{ color: 'var(--muted)' }}
					>
						Decimals
					</div>
					<div
						className="inline-flex rounded-[2px] border p-0.5 gap-0.5"
						style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
					>
						{DECIMALS_OPTIONS.map((decimals) => {
							const active = settings.decimals === decimals;
							return (
								<button
									key={decimals}
									type="button"
									aria-pressed={active}
									onClick={() => onChangeDecimals(decimals)}
									className={`px-3 py-1 rounded-[2px] font-mono-tabular text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
										active
											? 'font-semibold text-[var(--ink)]'
											: 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
									}`}
									style={active ? { backgroundColor: 'var(--surface)' } : undefined}
								>
									{decimals}
								</button>
							);
						})}
					</div>
				</div>

				<div className="space-y-1.5">
					<div
						className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]"
						style={{ color: 'var(--muted)' }}
					>
						Day clock
					</div>
					<div
						className="inline-flex rounded-[2px] border p-0.5 gap-0.5"
						style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
					>
						{CLOCK_FORMAT_OPTIONS.map((format) => {
							const active = settings.clockFormat === format;
							return (
								<button
									key={format}
									type="button"
									aria-pressed={active}
									onClick={() => onChangeClockFormat(format)}
									className={`px-3 py-1 rounded-[2px] font-mono-tabular text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
										active
											? 'font-semibold text-[var(--ink)]'
											: 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
									}`}
									style={active ? { backgroundColor: 'var(--surface)' } : undefined}
								>
									{format}
								</button>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
