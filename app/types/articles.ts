export type Author = {
    id: string;
    name: string;
    avatarUrl?: string;
    bio?: string;
};

export type Category = {
    id: string;
    name: string;
    slug: string;
};

export type ArticleStats = {
    viewCount: number;
    likeCount: number;
    commentCount: number;
    readingMinutes: number;
};

export type Article = {
    id: string;
    slug: string;
    title: string;
    href: string;
    excerpt?: string;
    content?: string;
    imageUrl?: string;
    category?: Category['name'];
    author?: Author;
    publishedAt?: string;
    stats?: ArticleStats;
};

export type ArticlesPageData = {
    featuredArticle?: Article;
    articles: Article[];
    categories: Category[];
    currentPage: number;
    totalPages: number;
};

export type ReadingPageData = {
    article: Article;
    relatedArticles: Article[];
};
