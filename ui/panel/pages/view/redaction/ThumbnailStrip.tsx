import ArticleThumbnail from '../../../components/ArticleThumbnail';

type ThumbnailStripProps = {
  title: string;
  categoryName?: string;
  images: string[];
  selected?: string;
  onSelect: (src: string) => void;
};

function background(src?: string) {
  if (!src) return undefined;
  return { backgroundImage: `url(${JSON.stringify(src)})` };
}

export function ThumbnailStrip({ title, categoryName, images, selected, onSelect }: ThumbnailStripProps) {
  return (
    <section aria-label="Vignette de l'article" className="flex flex-wrap items-center gap-4 border-b border-black/10 bg-gray-50 px-5 py-3">
      <ArticleThumbnail draftMode title={title} subtitle={categoryName} caption={selected} />
      {images.length === 0 && (
        <p className="text-sm text-gray-500">Ajoutez une image à l&apos;article pour choisir sa vignette.</p>
      )}
      <ul className="grid min-w-0 flex-1 basis-48 grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-2 max-h-28 overflow-y-auto p-1">
        {images.map((src, position) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`Utiliser l'image ${position + 1} comme vignette`}
              aria-pressed={src === selected}
              onClick={() => onSelect(src)}
              style={background(src)}
              className="h-14 w-full cursor-pointer rounded-md bg-gray-200 bg-cover bg-center aria-pressed:ring-2 aria-pressed:ring-[#e67e22] focus-visible:outline-2 focus-visible:outline-accent"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
