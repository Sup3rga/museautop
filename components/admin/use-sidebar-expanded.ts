import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'admin-sidebar-expanded';
const listeners = new Set<() => void>();
let isExpanded: boolean | null = null;

function readExpanded() {
  if (isExpanded !== null) return isExpanded;
  try {
    isExpanded = localStorage.getItem(STORAGE_KEY) !== 'false';
  } catch {
    isExpanded = true;
  }
  return isExpanded;
}

function toggleExpanded() {
  isExpanded = !readExpanded();
  try {
    localStorage.setItem(STORAGE_KEY, String(isExpanded));
  } catch {
    // Storage blocked: the choice still holds until the page is reloaded
  }
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSidebarExpanded() {
  const expanded = useSyncExternalStore(subscribe, readExpanded, () => true);
  return [expanded, toggleExpanded] as const;
}
