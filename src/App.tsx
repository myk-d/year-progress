import { Header } from './components/Header';
import { ProgressReadout } from './components/ProgressReadout';
import { useNow } from './hooks/useNow';
import { useTheme } from './hooks/useTheme';
import { formatPercentage, getYearProgress } from './lib/progress';

function App() {
	const now = useNow();
	const { theme, toggleTheme } = useTheme();
	const { year, percentage, dayOfYear, totalDays, daysLeft, dateLabel } = getYearProgress(now);
	const formattedPercentage = formatPercentage(percentage);

	return (
		<div className="min-h-svh flex flex-col items-center justify-center px-4 py-8">
			<div
				className="w-full max-w-[680px] rounded-[4px] border transition-colors duration-200"
				style={{
					backgroundColor: 'var(--surface)',
					borderColor: 'var(--line)',
				}}
			>
				<Header activeScale="YEAR" theme={theme} onToggleTheme={toggleTheme} />
				<main>
					<ProgressReadout
						label={`${year} Year Progress`}
						percentage={percentage}
						formattedPercentage={formattedPercentage}
						primaryMeta={`${year} · DAY ${dayOfYear} / ${totalDays}`}
						secondaryMeta={`${dateLabel} · ${daysLeft}D LEFT`}
					/>
				</main>
			</div>
		</div>
	);
}

export default App;
