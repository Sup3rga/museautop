import { useEffect, useRef } from 'react';
import type { Socket } from 'socket.io-client';

const STATS_EVENT = '/get/visitors/stats';
const ARTICLE_EVENT = '/article-data-update';
const REFRESH_DELAY = 30_000;

type RealtimeHandlers = {
  onVisitors: () => void;
  onArticles: () => void;
};

/**
 * Uses socket events only as refresh signals: figures are always read back
 * through the authorized API. The server pushes no visitor event to managers,
 * so the stats are requested at a regular interval.
 */
export function useDashboardRealtime(socket: Socket | null, handlers: RealtimeHandlers) {
  const latest = useRef(handlers);

  useEffect(() => {
    latest.current = handlers;
  });

  useEffect(() => {
    if (!socket) return;
    const refreshVisitors = () => latest.current.onVisitors();
    const refreshArticles = () => latest.current.onArticles();

    socket.on(STATS_EVENT, refreshVisitors);
    socket.on(ARTICLE_EVENT, refreshArticles);
    const timer = setInterval(() => socket.emit(STATS_EVENT), REFRESH_DELAY);

    return () => {
      clearInterval(timer);
      socket.off(STATS_EVENT, refreshVisitors);
      socket.off(ARTICLE_EVENT, refreshArticles);
    };
  }, [socket]);
}
