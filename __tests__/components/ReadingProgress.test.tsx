// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ReadingProgress } from '@/components/ui/reading-progress';

afterEach(cleanup);

const readValue = () => screen.getByRole('progressbar', { name: 'Reading progress' }).getAttribute('aria-valuenow');

describe('ReadingProgress', () => {
  it.each([
    [42.4, '42'],
    [42.6, '43'],
    [-10, '0'],
    [250, '100'],
    [Number.NaN, '0'],
  ])('clamps and rounds %s to %s', (progress, expected) => {
    render(<ReadingProgress progress={progress} />);

    expect(readValue()).toBe(expected);
  });

  it('sizes the bar to the progress', () => {
    render(<ReadingProgress progress={30} />);

    const bar = screen.getByRole('progressbar').firstElementChild as HTMLElement;
    expect(bar.style.width).toBe('30%');
  });

  it('shows the remaining estimate only on demand', () => {
    const { rerender } = render(<ReadingProgress progress={30} />);
    expect(screen.queryByText(/left to read/)).toBeNull();

    rerender(<ReadingProgress progress={30} showEstimate />);
    expect(screen.getByText('70% left to read')).toBeTruthy();
  });
});
