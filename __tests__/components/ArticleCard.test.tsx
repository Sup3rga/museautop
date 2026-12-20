// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ArticleCard, type Article } from '@/components/ui/article-card';

vi.mock('@/components/ui/lazy-content', () => ({
  LazyContent: ({ placeholder }: { placeholder: ReactNode }) => <div data-testid="lazy">{placeholder}</div>,
}));

afterEach(cleanup);

const article: Article = {
  title: 'Un titre',
  href: '/articles/un-titre',
  excerpt: 'Un extrait',
  imageUrl: '/cover.jpg',
  category: 'Culture',
  publishedAt: '12 mars 2026',
};

describe('ArticleCard', () => {
  it('links to the article and shows its details', () => {
    render(<ArticleCard article={article} />);

    expect(screen.getByRole('link').getAttribute('href')).toBe(article.href);
    expect(screen.getByRole('heading', { level: 3, name: article.title })).toBeTruthy();
    expect(screen.getByText('Culture')).toBeTruthy();
    expect(screen.getByText('Un extrait')).toBeTruthy();
    expect(screen.getByText('12 mars 2026')).toBeTruthy();
  });

  it('omits the category and excerpt in compact variant', () => {
    render(<ArticleCard article={article} variant="compact" />);

    expect(screen.queryByText('Culture')).toBeNull();
    expect(screen.queryByText('Un extrait')).toBeNull();
    expect(screen.getByText('12 mars 2026')).toBeTruthy();
  });

  it('renders a decorative image only when an image URL exists', () => {
    const { container, rerender } = render(<ArticleCard article={article} />);
    expect(container.querySelector('img')?.getAttribute('alt')).toBe('');

    rerender(<ArticleCard article={{ ...article, imageUrl: undefined }} />);
    expect(container.querySelector('img')).toBeNull();
  });

  it('defers the card behind a placeholder when lazy', () => {
    render(<ArticleCard article={article} lazy />);

    expect(screen.getByTestId('lazy')).toBeTruthy();
    expect(screen.queryByRole('link')).toBeNull();
  });
});
