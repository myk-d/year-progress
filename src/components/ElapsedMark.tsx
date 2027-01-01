interface ElapsedMarkProps {
	className?: string;
}

export function ElapsedMark({ className = 'w-5 h-5' }: ElapsedMarkProps) {
	return (
		<svg
			viewBox="0 0 20 20"
			fill="none"
			aria-hidden="true"
			className={className}
		>
			<rect x="2.5" y="5" width="15" height="10" stroke="currentColor" strokeWidth="1.5" />
			<rect x="2.5" y="5" width="10.5" height="10" fill="currentColor" />
			<line x1="13" y1="3" x2="13" y2="17" stroke="var(--accent)" strokeWidth="1.8" />
		</svg>
	);
}
