// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useReadingProgress } from '@/hooks/use-reading-progress';

const VIEWPORT = 500;

function makeTarget(height = 1500) {
  const element = document.createElement('article');
  const scrollTo = (top: number) => {
    element.getBoundingClientRect = () => ({ top, height }) as DOMRect;
    act(() => { window.dispatchEvent(new Event('scroll')); });
  };
  return { ref: { current: element }, scrollTo };
}

beforeEach(() => vi.stubGlobal('innerHeight', VIEWPORT));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('useReadingProgress', () => {
  it('tracks the scroll position within 0 and 100', () => {
    const { ref, scrollTo } = makeTarget();
    const { result } = renderHook(() => useReadingProgress(ref, vi.fn().mockResolvedValue(null)));

    scrollTo(-500);
    expect(result.current).toBe(50);
    scrollTo(-5000);
    expect(result.current).toBe(100);
    scrollTo(200);
    expect(result.current).toBe(0);
  });

  it('is complete when the content fits in the viewport', () => {
    const { ref, scrollTo } = makeTarget(300);
    const { result } = renderHook(() => useReadingProgress(ref, vi.fn().mockResolvedValue(null)));

    scrollTo(0);
    expect(result.current).toBe(100);
  });

  it('reports the start of reading only once', () => {
    const onStart = vi.fn().mockResolvedValue(null);
    const { ref, scrollTo } = makeTarget();
    renderHook(() => useReadingProgress(ref, onStart));

    scrollTo(0);
    expect(onStart).not.toHaveBeenCalled();
    scrollTo(-100);
    scrollTo(-200);
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('retries after a failed report', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const onStart = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(null);
    const { ref, scrollTo } = makeTarget();
    renderHook(() => useReadingProgress(ref, onStart));

    scrollTo(-100);
    await act(async () => {});
    scrollTo(-200);

    expect(onStart).toHaveBeenCalledTimes(2);
  });
});
