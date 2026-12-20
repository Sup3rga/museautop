import type { ReactNode } from 'react';
import { Button, Modal } from '@heroui/react';
import type { ArticleFields, Categories } from './types';
import { ScheduleFields } from './ScheduleFields';

export type FieldChange = <K extends keyof ArticleFields>(field: K, value: ArticleFields[K]) => void;

export const inputClass = 'w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-accent';

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-gray-700">
      {label}
      {children}
    </label>
  );
}

type SettingsProps = { fields: ArticleFields; categories: Categories; canSchedule: boolean; onChange: FieldChange };

function SettingsForm({ fields, categories, canSchedule, onChange }: SettingsProps) {
  return (
    <div className="flex flex-col gap-4">
      <Field label="Titre">
        <input autoFocus className={inputClass} value={fields.title} onChange={(e) => onChange('title', e.target.value)} />
      </Field>
      <Field label="Catégorie">
        <select className={inputClass} value={fields.category} onChange={(e) => onChange('category', e.target.value)}>
          <option value="">Choisir une catégorie</option>
          {Object.entries(categories).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </Field>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Field label="Thème">
          <input className={inputClass} value={fields.theme ?? ''} onChange={(e) => onChange('theme', e.target.value)} />
        </Field>
        <Field label="Durée de lecture estimée (min)">
          <input type="number" min={0} className={inputClass} value={fields.duration ?? ''} onChange={(e) => onChange('duration', e.target.value)} />
        </Field>
      </div>
      <Field label="Extrait">
        <textarea rows={4} className={inputClass} value={fields.resume ?? ''} onChange={(e) => onChange('resume', e.target.value)} />
      </Field>
      {canSchedule && <ScheduleFields fields={fields} onChange={onChange} />}
    </div>
  );
}

export function ArticleSettings({ isOpen, onClose, ...form }: SettingsProps & { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal>
      <Modal.Backdrop isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
        <Modal.Container scroll="inside">
          <Modal.Dialog className="admin-theme sm:max-w-xl">
            <Modal.Header>
              <Modal.Heading>Réglages de l&apos;article</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-1">
              <SettingsForm {...form} />
            </Modal.Body>
            <Modal.Footer>
              <Button variant="primary" onPress={onClose}>Terminé</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
