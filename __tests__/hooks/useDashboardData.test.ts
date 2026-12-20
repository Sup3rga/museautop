// @vitest-environment jsdom
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { SWRConfig } from 'swr';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDashboardData } from '@/hooks/useDashboardData';

const credentials = { managerId: 7, token: 'test-token', branchId: 3 };
const fetchMock = vi.fn();

// A fresh SWR cache per render keeps tests independent
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(SWRConfig, { value: { provider: () => new Map(), shouldRetryOnError: false } }, children);

beforeEach(() => vi.stubGlobal('fetch', fetchMock));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe('useDashboardData', () => {
  it('fetches nothing without credentials', () => {
    const { result } = renderHook(() => useDashboardData(null), { wrapper });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.metrics.data).toBeUndefined();
  });

  it('requests the three reports with the manager headers', async () => {
    fetchMock.mockImplementation(async (url: string) => ({ ok: true, json: async () => ({ data: url }) }));
    const { result } = renderHook(() => useDashboardData(credentials), { wrapper });

    await waitFor(() => expect(result.current.articles.data).toBe('/api/admin/dashboard/articles?metric=views'));
    expect(result.current.visitors.data).toBe('/api/admin/dashboard/visitors?period=daily');
    expect(result.current.metrics.data).toBe('/api/admin/dashboard');
    expect(fetchMock).toHaveBeenCalledWith('/api/admin/dashboard', {
      headers: { 'x-manager-id': '7', 'x-manager-token': 'test-token', 'x-branch-id': '3' },
    });
  });

  it('uses the requested period and metric', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ data: [] }) });
    renderHook(() => useDashboardData(credentials, 'monthly', 'likes'), { wrapper });

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));
    const urls = fetchMock.mock.calls.map(([url]) => url);
    expect(urls).toContain('/api/admin/dashboard/visitors?period=monthly');
    expect(urls).toContain('/api/admin/dashboard/articles?metric=likes');
  });

  it('exposes the failure status', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 403 });
    const { result } = renderHook(() => useDashboardData(credentials), { wrapper });

    await waitFor(() => expect(result.current.metrics.error?.message).toBe('Dashboard request failed (403)'));
  });
});
