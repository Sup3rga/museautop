'use client';

import { Description, InputGroup, Label, TextField } from '@heroui/react';
import type { ChangeEventHandler, FocusEventHandler, KeyboardEventHandler, ReactNode } from 'react';

type FieldElement = HTMLInputElement & HTMLTextAreaElement;

type AdminTextFieldProps = {
  label?: ReactNode;
  type?: string;
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  helperText?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  className?: string;
  onChange?: ChangeEventHandler<FieldElement>;
  onBlur?: FocusEventHandler<FieldElement>;
  onKeyDown?: KeyboardEventHandler<FieldElement>;
};

export function AdminTextField(props: AdminTextFieldProps) {
  const { label, helperText, startIcon, endIcon, multiline, rows, disabled, className = '', ...inputProps } = props;
  const Control = multiline ? InputGroup.TextArea : InputGroup.Input;

  return (
    <TextField isDisabled={disabled} className={`flex w-full flex-col gap-1 ${className}`}
      aria-label={label ? undefined : inputProps.placeholder}>
      {label && <Label>{label}</Label>}
      <InputGroup className="min-h-10 w-full rounded-xl border border-[#d9dbe4] bg-white shadow-none">
        {startIcon && <InputGroup.Prefix>{startIcon}</InputGroup.Prefix>}
        <Control className="w-full" rows={multiline ? rows : undefined} {...inputProps} />
        {endIcon && <InputGroup.Suffix>{endIcon}</InputGroup.Suffix>}
      </InputGroup>
      {helperText && <Description>{helperText}</Description>}
    </TextField>
  );
}
