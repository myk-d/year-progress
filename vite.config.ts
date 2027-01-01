import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react()],
	build: {
		outDir: 'build',
	},
	test: {
		environment: 'node',
		// A zone with DST, so calendar and elapsed-time math are tested against clock shifts.
		env: { TZ: 'Europe/Kyiv' },
	},
});
