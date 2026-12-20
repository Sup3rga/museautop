// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { TiptapEditor } from '@/components/ui/tiptap-editor';

// jsdom has no layout: ProseMirror needs these to scroll to the selection
beforeAll(() => {
  Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
});
afterEach(cleanup);

const findSheet = () => screen.findByRole('textbox', { name: "Contenu de l'article" });

describe('TiptapEditor', () => {
  it('renders the content with its toolbar and reports readiness', async () => {
    const onReady = vi.fn();
    render(<TiptapEditor content="<p>Bonjour</p>" onChange={vi.fn()} onReady={onReady} />);

    expect((await findSheet()).textContent).toContain('Bonjour');
    expect(screen.getByRole('toolbar', { name: 'Mise en forme' })).toBeTruthy();
    await waitFor(() => expect(onReady).toHaveBeenCalledTimes(1));
  });

  it('hides the toolbar and locks the sheet when read only', async () => {
    render(<TiptapEditor content="<p>Lecture</p>" onChange={vi.fn()} readOnly />);

    expect((await findSheet()).getAttribute('contenteditable')).toBe('false');
    expect(screen.queryByRole('toolbar')).toBeNull();
  });

  it('calls onChange with HTML and JSON after a formatting command', async () => {
    const onChange = vi.fn();
    render(<TiptapEditor content="<p>Titre</p>" onChange={onChange} />);
    await findSheet();

    fireEvent.click(screen.getByRole('button', { name: 'Titre 2' }));

    await waitFor(() => expect(onChange).toHaveBeenCalled());
    const [html, json] = onChange.mock.lastCall!;
    expect(html).toContain('<h2>Titre</h2>');
    expect(json.type).toBe('doc');
  });

  it('loads content arriving after mount without firing onChange', async () => {
    const onChange = vi.fn();
    const { rerender } = render(<TiptapEditor content="<p></p>" onChange={onChange} />);
    const sheet = await findSheet();

    rerender(<TiptapEditor content="<p>Brouillon</p>" onChange={onChange} />);

    await waitFor(() => expect(sheet.textContent).toContain('Brouillon'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('offers image upload only when an upload adapter is provided', async () => {
    const { unmount } = render(<TiptapEditor content="" onChange={vi.fn()} />);
    await findSheet();
    expect(screen.queryByRole('button', { name: 'Ajouter une image' })).toBeNull();
    unmount();

    render(<TiptapEditor content="" onChange={vi.fn()} uploadAdapter={vi.fn()} />);
    await findSheet();
    expect(screen.getByRole('button', { name: 'Ajouter une image' })).toBeTruthy();
  });

  it('rejects an invalid link address', async () => {
    render(<TiptapEditor content="<p>Lien</p>" onChange={vi.fn()} />);
    await findSheet();

    fireEvent.click(screen.getByRole('button', { name: 'Lien' }));
    const input = screen.getByRole('textbox', { name: 'Adresse du lien' });
    fireEvent.change(input, { target: { value: 'javascript:alert(1)' } });
    fireEvent.submit(input.closest('form')!);

    expect(screen.getByRole('alert').textContent).toContain('adresse complète');
  });
});
