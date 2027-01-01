// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useNow } from './useNow';

const START = new Date(2027, 0, 1, 12, 0, 0);

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

describe('useNow', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(START);
	});

	afterEach(() => {
		cleanup();
		vi.useRealTimers();
		vi.restoreAllMocks();
	});

	it('updates every 1000ms', () => {
		const { result } = renderHook(() => useNow());

		advance(999);
		expect(result.current).toEqual(START);

		advance(1);
		expect(result.current.getTime()).toBe(START.getTime() + 1000);

		advance(1000);
		expect(result.current.getTime()).toBe(START.getTime() + 2000);
	});

	it('uses a custom interval', () => {
		const { result } = renderHook(() => useNow(5000));

		advance(4999);
		expect(result.current).toEqual(START);

		advance(1);
		expect(result.current.getTime()).toBe(START.getTime() + 5000);
	});

	it('refreshes when the tab becomes visible', () => {
		const { result } = renderHook(() => useNow());
		vi.setSystemTime(START.getTime() + 60_000);

		act(() => void document.dispatchEvent(new Event('visibilitychange')));

		expect(result.current.getTime()).toBe(START.getTime() + 60_000);
	});

	it('clears the timer and listener on unmount', () => {
		const removeListener = vi.spyOn(document, 'removeEventListener');
		const { unmount } = renderHook(() => useNow());
		expect(vi.getTimerCount()).toBe(1);

		unmount();

		expect(vi.getTimerCount()).toBe(0);
		expect(removeListener).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
	});
});
