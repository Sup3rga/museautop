'use client';

import type { Editor, JSONContent } from '@tiptap/react';
import { createImageUploader } from '@/lib/tiptap-extensions/ImageUpload';
import { getArticleImages } from '@/lib/tiptap-extensions/ArticleThumbnail';
import Management from '../../utils/Management';
import Route from '../../utils/Route';
import Url from '../../utils/Url';
import AlertableComponent from './AlertableComponent';
import { ArticleReader } from './redaction/ArticleReader';
import type { FieldChange } from './redaction/ArticleSettings';
import { RedactorWorkspace } from './redaction/RedactorWorkspace';
import { buildDraft, buildSubmission, loadCategories, readArticle, readDraft, type LoadedRedaction } from './redaction/redaction';
import type { ArticleFields, Categories, EditedArticle } from './redaction/types';

type RedactorProps = { article?: string | null; draft?: string | null };

type RedactorState = ArticleFields & {
  categories: Categories;
  images: string[];
  openConfig: boolean;
  edit: EditedArticle | null;
  readOnly: boolean;
  loading: boolean;
};

export default class Redactor extends AlertableComponent {
  editor: Editor | null = null;
  uploadImage = createImageUploader('artimg');

  constructor(props: RedactorProps) {
    super(props);
    const article = props.article ? JSON.parse(props.article) : null;
    this.state = {
      ...super.getState(),
      title: '', content: '', date: '', time: '', publishauto: false,
      categories: {}, category: '', theme: '', resume: '', duration: 0,
      loading: true, images: [], openConfig: false, edit: article, readOnly: false,
      ...article,
    };
  }

  get fields() {
    return this.state as unknown as RedactorState;
  }

  componentDidMount() {
    super.componentDidMount();
    if (!Management.isGranted(1)) return this.banForPrivilege();
    this.reload();
  }

  reload() {
    loadCategories()
      .then((categories) => this.setState({ categories }))
      .catch(this.setReloadable.bind(this));
    const id = Url.get().match(/\/writing\/new\/((?:dft-)?[0-9]+)/)?.[1];
    if (!id) return this.setState({ loading: false });
    if (id.startsWith('dft-')) return this.show(readDraft(id.replace('dft-', '')));
    readArticle(id).then((loaded) => this.show(loaded)).catch(this.setReloadable.bind(this));
  }

  show(loaded: LoadedRedaction | null) {
    if (!loaded) return Route.back();
    // a draft of someone else is off limits, a published article stays readable
    if (loaded.readOnly && loaded.edit.draft) return this.banForPrivilege();
    this.setState({ ...loaded, loading: false });
  }

  handleReady = (editor: Editor) => {
    this.editor = editor;
    this.setState({ images: getArticleImages(editor) });
    editor.commands.setThumbnail(this.fields.caption ?? null);
  };

  handleContent = (content: string, _json: JSONContent) => {
    if (this.editor) this.setState({ content, images: getArticleImages(this.editor) });
  };

  handleField: FieldChange = (field, value) => this.setState({ [field]: value });

  chooseThumbnail = (caption: string) => {
    this.editor?.commands.setThumbnail(caption);
    this.setState({ caption });
  };

  warn(content: string) {
    this.toggleDialog({ open: true, content });
  }

  submit = () => {
    const { title, category, edit } = this.fields;
    if (!this.editor || this.editor.isEmpty || !title.length || !String(category).length) {
      return this.warn('Vous devez soumettre un article avec au moins un titre, un contenu dans une catégorie spécifique');
    }
    this.showLoading();
    const fields = { ...this.fields, content: this.editor.getHTML() };
    Management.commitRedaction(buildSubmission(fields, getArticleImages(this.editor), edit))
      .then((response) => this.finishSubmission(response as { code: number }))
      .catch((message: string) => this.toggleDialog({ content: message, manual: true }));
  };

  finishSubmission({ code }: { code: number }) {
    const { edit } = this.fields;
    if (edit?.draft) Management.removeDraft(edit.index);
    this.toggleDialog({ open: false });
    this.toggleSnack({ content: Management.readCode(code) });
    if (!edit || !('id' in edit)) setTimeout(() => Route.back(), 300);
  }

  saveDraft = async () => {
    const { title, edit } = this.fields;
    if (!this.editor || this.editor.isEmpty || !title.length) {
      return this.warn("Veuillez renseigner au moins le titre et le contenu de l'article pour l'enregistrer pour plus tard");
    }
    if (getArticleImages(this.editor).length) {
      this.warn('Les images uploadés de votre article sont disponibles seulement pour 5 jours !');
    }
    const fields = { ...this.fields, content: this.editor.getHTML() };
    await Management.addDraft(buildDraft(fields, this.editor.getJSON(), edit));
    Route.back();
  };

  render() {
    if ((this.block = this.blockRender())) return this.block;
    const { title, content, readOnly, category, categories, images, caption, openConfig, edit } = this.fields;
    if (readOnly) return <ArticleReader title={title} content={content} />;
    return (
      <div className="admin-theme flex h-full w-full flex-col">
        <RedactorWorkspace
          header={{
            title, categoryName: categories[String(category)], isUpdate: Boolean(edit && 'id' in edit),
            onConfigure: () => this.setState({ openConfig: true }), onSaveDraft: this.saveDraft, onSubmit: this.submit,
          }}
          strip={{ title, categoryName: categories[String(category)], images, selected: caption, onSelect: this.chooseThumbnail }}
          editor={{ content, onChange: this.handleContent, onReady: this.handleReady, uploadAdapter: this.uploadImage }}
          settings={{
            isOpen: openConfig, onClose: () => this.setState({ openConfig: false }),
            fields: this.fields, categories, canSchedule: !edit?.published, onChange: this.handleField,
          }}
        />
        {super.renderDialog()}
      </div>
    );
  }
}
