import type { Theme } from '../hooks/useTheme';
import type { ScaleProgress } from './progress';

interface SnapshotPalette {
	bg: string;
	surface: string;
	ink: string;
	muted: string;
	line: string;
	track: string;
	accent: string;
}

const PALETTES: Record<Theme, SnapshotPalette> = {
	light: {
		bg: '#F6F5F0',
		surface: '#FFFFFF',
		ink: '#121316',
		muted: '#6B6D74',
		line: '#DCDAD2',
		track: '#E7E5DD',
		accent: '#E04A1D',
	},
	dark: {
		bg: '#0E0F12',
		surface: '#15171C',
		ink: '#F2F1EC',
		muted: '#8A8D96',
		line: '#262932',
		track: '#1F222A',
		accent: '#FF5A26',
	},
};

export const SNAPSHOT_WIDTH = 1200;
export const SNAPSHOT_HEIGHT = 630;

export function buildSnapshotFilename(scale: string, now: Date): string {
	const yyyy = now.getFullYear();
	const mm = String(now.getMonth() + 1).padStart(2, '0');
	const dd = String(now.getDate()).padStart(2, '0');
	return `elapsed-${scale}-${yyyy}-${mm}-${dd}.png`;
}

export function renderSnapshotCanvas(
	canvas: HTMLCanvasElement,
	progress: ScaleProgress,
	formattedPercentage: string,
	theme: Theme,
): void {
	canvas.width = SNAPSHOT_WIDTH;
	canvas.height = SNAPSHOT_HEIGHT;

	const ctx = canvas.getContext('2d');
	if (!ctx) return;

	const p = PALETTES[theme];
	const mono = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
	const sans = "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";

	// Background canvas
	ctx.fillStyle = p.bg;
	ctx.fillRect(0, 0, SNAPSHOT_WIDTH, SNAPSHOT_HEIGHT);

	// Centered Swiss-grid instrument card
	const cardX = 80;
	const cardY = 85;
	const cardW = SNAPSHOT_WIDTH - 160;
	const cardH = SNAPSHOT_HEIGHT - 170;

	ctx.fillStyle = p.surface;
	ctx.fillRect(cardX, cardY, cardW, cardH);
	ctx.strokeStyle = p.line;
	ctx.lineWidth = 2;
	ctx.strokeRect(cardX + 1, cardY + 1, cardW - 2, cardH - 2);

	// Header divider
	const headerH = 84;
	ctx.beginPath();
	ctx.moveTo(cardX, cardY + headerH);
	ctx.lineTo(cardX + cardW, cardY + headerH);
	ctx.strokeStyle = p.line;
	ctx.lineWidth = 2;
	ctx.stroke();

	// Elapsed geometric mark in header
	const markX = cardX + 48;
	const markY = cardY + 30;
	ctx.strokeStyle = p.ink;
	ctx.lineWidth = 2.4;
	ctx.strokeRect(markX, markY + 4, 28, 16);
	ctx.fillStyle = p.ink;
	ctx.fillRect(markX, markY + 4, 19, 16);
	ctx.strokeStyle = p.accent;
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(markX + 19, markY);
	ctx.lineTo(markX + 19, markY + 24);
	ctx.stroke();

	// ELAPSED wordmark
	ctx.fillStyle = p.ink;
	ctx.font = `600 20px ${sans}`;
	ctx.textBaseline = 'middle';
	ctx.textAlign = 'left';
	ctx.fillText('E L A P S E D', markX + 44, cardY + headerH / 2 + 1);

	// Active scale badge on right
	ctx.fillStyle = p.muted;
	ctx.font = `500 18px ${mono}`;
	ctx.textAlign = 'right';
	ctx.fillText(progress.scale.toUpperCase(), cardX + cardW - 48, cardY + headerH / 2 + 1);

	// Hero percentage (split integer & decimal part)
	const [intPart, fracPart] = formattedPercentage.split('.');
	const contentX = cardX + 48;
	const contentRight = cardX + cardW - 48;
	const metricY = cardY + headerH + 128;

	ctx.textAlign = 'left';
	ctx.textBaseline = 'alphabetic';
	ctx.fillStyle = p.ink;
	ctx.font = `600 104px ${mono}`;
	ctx.fillText(intPart, contentX, metricY);
	const intWidth = ctx.measureText(intPart).width;

	ctx.fillStyle = p.muted;
	ctx.font = `400 50px ${mono}`;
	ctx.fillText(fracPart !== undefined ? `.${fracPart}%` : '%', contentX + intWidth + 2, metricY);

	// Right-aligned metadata
	ctx.textAlign = 'right';
	ctx.fillStyle = p.ink;
	ctx.font = `500 20px ${mono}`;
	ctx.fillText(progress.primaryMeta.toUpperCase(), contentRight, metricY - 34);

	ctx.fillStyle = p.muted;
	ctx.font = `400 18px ${mono}`;
	ctx.fillText(progress.secondaryMeta.toUpperCase(), contentRight, metricY - 4);

	// Progress bar
	const barX = contentX;
	const barY = metricY + 54;
	const barW = contentRight - contentX;
	const barH = 22;
	const clamped = Math.min(100, Math.max(0, progress.percentage));
	const fillW = (barW * clamped) / 100;

	ctx.fillStyle = p.track;
	ctx.fillRect(barX, barY, barW, barH);
	ctx.fillStyle = p.ink;
	ctx.fillRect(barX, barY, fillW, barH);

	// Signal-orange needle
	const needleX = Math.min(barX + barW - 4, Math.max(barX, barX + fillW - 2));
	ctx.fillStyle = p.accent;
	ctx.fillRect(needleX, barY, 4, barH);

	// Ruler ticks
	const tickY = barY + barH + 12;
	const count = progress.ticks.length;
	ctx.font = `400 16px ${mono}`;
	ctx.textBaseline = 'top';
	progress.ticks.forEach((tick, i) => {
		const ratio = count > 1 ? i / (count - 1) : 0;
		const tx = barX + barW * ratio;
		ctx.fillStyle = p.line;
		ctx.fillRect(Math.round(tx), tickY, 2, 10);

		ctx.fillStyle = p.muted;
		ctx.textAlign = i === 0 ? 'left' : i === count - 1 ? 'right' : 'center';
		ctx.fillText(tick, tx, tickY + 16);
	});

	// Subtle footer URL
	ctx.fillStyle = p.muted;
	ctx.font = `400 15px ${mono}`;
	ctx.textAlign = 'right';
	ctx.textBaseline = 'bottom';
	ctx.fillText('year-progresss.web.app', cardX + cardW, SNAPSHOT_HEIGHT - 32);
}

export function downloadProgressPng(
	progress: ScaleProgress,
	formattedPercentage: string,
	theme: Theme,
	now: Date,
): boolean {
	try {
		const canvas = document.createElement('canvas');
		renderSnapshotCanvas(canvas, progress, formattedPercentage, theme);
		const url = canvas.toDataURL('image/png');
		const link = document.createElement('a');
		link.href = url;
		link.download = buildSnapshotFilename(progress.scale, now);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		return true;
	} catch {
		return false;
	}
}
