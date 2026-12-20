import { Field, inputClass, type FieldChange } from './ArticleSettings';
import type { ArticleFields } from './types';

export function ScheduleFields({ fields, onChange }: { fields: ArticleFields; onChange: FieldChange }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <input
          type="checkbox"
          className="size-4 accent-[#12172d]"
          checked={fields.publishauto ?? false}
          onChange={(e) => onChange('publishauto', e.target.checked)}
        />
        Publier automatiquement
      </label>
      {!fields.publishauto && (
        <div className="flex gap-4">
          <Field label="Date de publication">
            <input type="date" className={inputClass} value={fields.date} onChange={(e) => onChange('date', e.target.value)} />
          </Field>
          <Field label="Heure">
            <input type="time" className={inputClass} value={fields.time} onChange={(e) => onChange('time', e.target.value)} />
          </Field>
        </div>
      )}
    </fieldset>
  );
}
