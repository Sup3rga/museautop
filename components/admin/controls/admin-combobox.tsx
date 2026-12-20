'use client';

import { ComboBox, InputGroup, Label, ListBox } from '@heroui/react';
import type { FocusEventHandler, ReactNode } from 'react';

type AdminComboBoxProps = {
  options?: (string | number)[];
  value?: string | number;
  label?: string;
  placeholder?: string | number;
  type?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  className?: string;
  onChange?: (event: { target: { value: string } }) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
};

export function AdminComboBox(props: AdminComboBoxProps) {
  const { options = [], value, label, placeholder, type = 'text', startIcon, endIcon, className = '' } = props;

  return (
    <ComboBox allowsCustomValue inputValue={String(value ?? '')} className={`w-full ${className}`}
      aria-label={label ? undefined : String(placeholder ?? '')}
      onInputChange={(text) => props.onChange?.({ target: { value: text } })}>
      {label && <Label>{label}</Label>}
      <ComboBox.InputGroup>
        <InputGroup className="min-h-10 w-full rounded-xl border border-[#d9dbe4] bg-white shadow-none">
          {startIcon && <InputGroup.Prefix>{startIcon}</InputGroup.Prefix>}
          <InputGroup.Input type={type} className="w-full" onBlur={props.onBlur}
            placeholder={placeholder === undefined ? undefined : String(placeholder)} />
          {endIcon && <InputGroup.Suffix>{endIcon}</InputGroup.Suffix>}
        </InputGroup>
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option} id={String(option)} textValue={String(option)}>
              {option}
            </ListBox.Item>
          ))}
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  );
}
