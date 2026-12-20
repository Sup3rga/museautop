import Management from '../../../utils/Management';
import AkaDatetime from '../../../utils/AkaDatetime';
import type { ArticleFields, Categories, EditedArticle } from './types';

export type LoadedRedaction = Partial<ArticleFields> & { edit: EditedArticle; readOnly: boolean };

export async function loadCategories(): Promise<Categories> {
  const list = (await Management.getArticlesCategory()) as { id: number; name: string }[];
  return Object.fromEntries(list.map(({ id, name }) => [String(id), name]));
}

export function isWrittenBySomeoneElse(article: EditedArticle) {
  if (!article.createdBy) return false;
  return article.createdBy.id != (Management.data as { id?: number }).id && !Management.isGranted(2);
}

export function readDraft(index: string): LoadedRedaction | null {
  const draft = Management.getDraft(index as never);
  if (!draft) return null;
  const { title, content, category, caption, publishauto, date, time } = draft;
  return { title, content, category, caption, publishauto, date, time, edit: draft, readOnly: isWrittenBySomeoneElse(draft) };
}

export async function readArticle(id: string): Promise<LoadedRedaction | null> {
  const article = await Management.getArticle(id as never);
  if (!article) return null;
  const schedule = new AkaDatetime(article.postOn);
  return {
    title: article.title,
    content: article.content,
    category: article.category.id,
    caption: article.caption,
    date: schedule.getDate(),
    time: schedule.getTime(),
    edit: article,
    readOnly: isWrittenBySomeoneElse(article),
  };
}

export function buildSubmission(fields: ArticleFields, images: string[], edit: EditedArticle | null) {
  const { title, content, caption, category, theme, resume, duration, publishauto, date, time } = fields;
  const isScheduled = !publishauto && date.length > 0 && time.length > 0;
  return {
    title, content, caption, category, theme, resume, duration,
    schdate: isScheduled ? `${date} ${time}` : null,
    img: images,
    ...(edit && 'id' in edit ? { id: edit.id } : {}),
    ...Management.defaultQuery(),
  };
}

export function buildDraft(fields: ArticleFields, contentJson: unknown, edit: EditedArticle | null) {
  const { title, content, category, theme, duration, resume, caption, publishauto, date, time } = fields;
  return {
    ...(edit ?? {}),
    title, content, contentJson, category, theme, duration, resume, caption, publishauto, date, time,
    lastModified: AkaDatetime.now(),
    draft: true,
  };
}
