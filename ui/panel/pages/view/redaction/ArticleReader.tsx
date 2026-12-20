import { LazyEditor } from './LazyEditor';

export function ArticleReader({ title, content }: { title: string; content: string }) {
  return (
    <article className="admin-theme h-full w-full overflow-y-auto">
      <h1 className="px-5 py-4 font-heading text-3xl font-bold text-accent">{title}</h1>
      <LazyEditor content={content} readOnly onChange={() => {}} />
    </article>
  );
}
