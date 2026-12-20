import { Button } from '@heroui/react';
import { Clock, Send, SlidersHorizontal } from 'lucide-react';

type RedactorHeaderProps = {
  title: string;
  categoryName?: string;
  isUpdate: boolean;
  onConfigure: () => void;
  onSaveDraft: () => void;
  onSubmit: () => void;
};

export function RedactorHeader({ title, categoryName, isUpdate, onConfigure, onSaveDraft, onSubmit }: RedactorHeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-black/10 bg-white px-5 py-3">
      <button type="button" onClick={onConfigure} className="min-w-0 flex-1 basis-60 cursor-pointer text-left">
        <span className={`block truncate font-heading text-2xl font-bold ${title ? 'text-accent' : 'text-gray-400'}`}>
          {title || "Le titre de l'article"}
        </span>
        <span className="block truncate text-sm text-gray-500">{categoryName ?? 'Aucune catégorie'}</span>
      </button>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="ghost" onPress={onConfigure}>
          <SlidersHorizontal size={16} aria-hidden />
          Réglages
        </Button>
        <Button size="sm" variant="secondary" onPress={onSaveDraft}>
          <Clock size={16} aria-hidden />
          Enregistrer le brouillon
        </Button>
        <Button size="sm" variant="primary" onPress={onSubmit}>
          <Send size={16} aria-hidden />
          {isUpdate ? 'Mettre à jour' : 'Publier'}
        </Button>
      </div>
    </header>
  );
}
