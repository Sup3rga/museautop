import type { ComponentProps } from 'react';
import { ArticleSettings } from './ArticleSettings';
import { LazyEditor } from './LazyEditor';
import { RedactorHeader } from './RedactorHeader';
import { ThumbnailStrip } from './ThumbnailStrip';

type WorkspaceProps = {
  header: ComponentProps<typeof RedactorHeader>;
  strip: ComponentProps<typeof ThumbnailStrip>;
  editor: ComponentProps<typeof LazyEditor>;
  settings: ComponentProps<typeof ArticleSettings>;
};

export function RedactorWorkspace({ header, strip, editor, settings }: WorkspaceProps) {
  return (
    <>
      <RedactorHeader {...header} />
      <ThumbnailStrip {...strip} />
      <div className="min-h-0 max-h-[80vh] flex-1 overflow-y-auto">
        <LazyEditor {...editor} />
      </div>
      <ArticleSettings {...settings} />
    </>
  );
}
