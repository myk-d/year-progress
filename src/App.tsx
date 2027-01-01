import { Header } from './components/Header';
import { ProgressReadout } from './components/ProgressReadout';
import { useNow } from './hooks/useNow';
import { useScale } from './hooks/useScale';
import { useTheme } from './hooks/useTheme';
import { formatPercentage, getScaleProgress } from './lib/progress';

function App() {
	const now = useNow();
	const { scale, setScale } = useScale();
	const { theme, toggleTheme } = useTheme();
	const { label, percentage, primaryMeta, secondaryMeta, ticks } = getScaleProgress(scale, now);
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
				<Header
					activeScale={scale}
					onSelectScale={setScale}
					theme={theme}
					onToggleTheme={toggleTheme}
				/>
				<main>
					<ProgressReadout
						label={label}
						percentage={percentage}
						formattedPercentage={formattedPercentage}
						primaryMeta={primaryMeta}
						secondaryMeta={secondaryMeta}
						ticks={ticks}
					/>
				</main>
			</div>
		</div>
	);
}

export default App;
