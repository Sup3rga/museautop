'use client';

import { Checkbox, Switch } from '@heroui/react';
import type { ReactNode } from 'react';

type ToggleProps = {
  label?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
};

export function AdminCheckbox({ label, checked, defaultChecked, indeterminate, disabled, onChange }: ToggleProps) {
  return (
    <Checkbox isSelected={checked} defaultSelected={defaultChecked} isIndeterminate={indeterminate}
      isDisabled={disabled} onChange={onChange} aria-label={label ? undefined : 'Sélectionner'}>
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        {label}
      </Checkbox.Content>
    </Checkbox>
  );
}

export function AdminSwitch({ label, checked, disabled, onChange }: ToggleProps) {
  return (
    <Switch isSelected={checked} isDisabled={disabled} onChange={onChange}
      aria-label={label ? undefined : 'Activer'}>
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        {label}
      </Switch.Content>
    </Switch>
  );
}
