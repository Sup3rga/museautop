'use client';

import { Component, type ReactNode } from 'react';
import { Button, Skeleton } from '@heroui/react';

export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4" aria-busy="true" aria-label="Chargement des chiffres">
      {[0, 1, 2, 3].map((card) => (
        <Skeleton key={card} className="h-28 rounded-xl" />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return <Skeleton className="h-80 rounded-xl" aria-label="Chargement du graphique" />;
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-[var(--border)] p-5">
      <p className="text-sm">{message}</p>
      <Button size="sm" variant="outline" onPress={onRetry}>
        Réessayer
      </Button>
    </div>
  );
}

type BoundaryState = { failed: boolean };

/** Keeps a crashing section from taking the whole dashboard down. */
export class SectionBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error('[Dashboard]', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <LoadError message="Cette section n’a pas pu s’afficher." onRetry={() => this.setState({ failed: false })} />
    );
  }
}
