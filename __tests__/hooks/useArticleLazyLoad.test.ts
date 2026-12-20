// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useArticleLazyLoad } from '@/hooks/useArticleLazyLoad';

const observe = vi.fn();
const unobserve = vi.fn();
const disconnect = vi.fn();
const fetchMock = vi.fn();
let intersect: (entries: Partial<IntersectionObserverEntry>[]) => void;

class ObserverStub {
  constructor(callback: typeof intersect) { intersect = callback; }
  observe = observe;
  unobserve = unobserve;
  disconnect = disconnect;
}

const section = (id: string) => Object.assign(document.createElement('div'), { id });

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', ObserverStub);
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe('useArticleLazyLoad', () => {
  it('loads only the visible sections and stops observing them', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ sections: [{ id: 's1', html: '<p>1</p>' }] }) });
    const { result } = renderHook(() => useArticleLazyLoad('mon article'));
    const [first, second] = [section('s1'), section('s2')];
    act(() => { result.current.registerSection(first); result.current.registerSection(second); });

    act(() => intersect([{ isIntersecting: true, target: first }, { isIntersecting: false, target: second }]));

    await waitFor(() => expect(result.current.sections).toEqual({ s1: '<p>1</p>' }));
    expect(fetchMock).toHaveBeenCalledWith('/api/articles/mon%20article/sections?ids=s1');
    expect(unobserve).toHaveBeenCalledWith(first);
    expect(unobserve).not.toHaveBeenCalledWith(second);
  });

  it('flags an error when the request fails', async () => {
    fetchMock.mockResolvedValue({ ok: false, statusText: 'Not Found' });
    const { result } = renderHook(() => useArticleLazyLoad('slug'));

    act(() => intersect([{ isIntersecting: true, target: section('s1') }]));

    await waitFor(() => expect(result.current.hasError).toBe(true));
    expect(result.current.sections).toEqual({});
  });

  it('does not fetch when nothing is visible', () => {
    renderHook(() => useArticleLazyLoad('slug'));

    act(() => intersect([{ isIntersecting: false, target: section('s1') }]));

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('disconnects the observer on unmount', () => {
    const { unmount } = renderHook(() => useArticleLazyLoad('slug'));

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });
});
