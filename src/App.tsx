import logo from './assets/logo.svg';
import { useNow } from './hooks/useNow';
import { formatPercentage, getYearProgress } from './lib/progress';

function App() {
	const now = useNow();
	const { year, percentage, dayOfYear, totalDays, dateLabel } = getYearProgress(now);

	return (
		<div className="flex flex-col items-center justify-center h-svh">
			<div className="flex flex-col justify-self-center items-center justify-center">
				<img src={logo} className="mb-4" alt="logo" />
				<p className="font-bold text-cyan-900 text-xl">{year} Year Progress</p>
				<p className="text-slate-600">Today is {dateLabel}</p>
				<p className="font-medium">
					{dayOfYear}/{totalDays}
				</p>
				<p className="font-medium tabular-nums">
					{formatPercentage(percentage)}% - {year}
				</p>
				<div className="mt-4 flex items-center h-10 w-80 rounded-lg border-4 border-cyan-600 overflow-hidden bg-gray-200">
					<div
						className="h-full "
						style={{
							width: `${percentage}%`,
							backgroundColor: '#001247',
						}}
					/>
					<div
						className="h-full flex-grow"
						style={{
							width: `${100 - percentage}%`,
							backgroundColor: '#adebff',
						}}
					/>
				</div>
			</div>
		</div>
	);
}

export default App;
