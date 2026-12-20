export type ArticleSummary = {
    id: number;
    title: string;
    slug: string;
    resume: string;
    theme: string;
    duration: number;
    postOn: string;
    caption: string | null;
    category: {name: string};
    createdBy?: {firstname: string; lastname: string};
};

export type ArticlePage = {articles: ArticleSummary[]; total: number};
