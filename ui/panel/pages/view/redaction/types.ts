export type ArticleFields = {
  title: string;
  content: string;
  caption?: string;
  category: string | number;
  theme: string;
  resume: string;
  duration: number | string;
  publishauto: boolean;
  date: string;
  time: string;
};

export type EditedArticle = {
  id?: number;
  index?: number;
  draft?: boolean;
  published?: boolean;
  createdBy?: { id: number };
};

export type Categories = Record<string, string>;
