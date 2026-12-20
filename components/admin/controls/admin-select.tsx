'use client';

import { Label, ListBox, Select } from '@heroui/react';
import type { ReactNode } from 'react';

type AdminSelectProps = {
  list?: Record<string, ReactNode>;
  label?: string;
  value?: string | number;
  placeholder?: string;
  className?: string;
  onChange?: (event: { target: { value: string } }) => void;
};

export function AdminSelect({ list = {}, label, value, placeholder, className = '', onChange }: AdminSelectProps) {
  const selected = value === undefined || value === '' ? null : String(value);

  return (
    <Select value={selected} placeholder={placeholder} className={`w-full ${className}`}
      aria-label={label ? undefined : placeholder ?? 'Sélection'}
      onChange={(key) => onChange?.({ target: { value: String(key) } })}>
      {label && <Label>{label}</Label>}
      <Select.Trigger className="min-h-9! rounded-xl! border! border-[#d9dbe4]! bg-white! shadow-none!">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {Object.entries(list).map(([key, text]) => (
            <ListBox.Item key={key} id={key} textValue={typeof text === 'string' ? text : key}>
              {text}
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
