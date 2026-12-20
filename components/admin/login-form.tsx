'use client';

import { useState, type FormEvent } from 'react';
import { Button, Checkbox, FieldError, Input, InputGroup, Label, Spinner, TextField } from '@heroui/react';
import { Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';

const credentialsSchema = z.object({
  username: z.string().trim().min(1, 'Saisissez votre pseudo'),
  password: z.string().min(1, 'Saisissez votre mot de passe'),
});

export type LoginCredentials = z.infer<typeof credentialsSchema> & { remember: boolean };

const fieldClass = 'h-12 rounded-xl border border-[#e3e5ec] bg-[#f6f7f9] shadow-none';

type FieldErrors = Partial<Record<'username' | 'password', string[]>>;

type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void;
  loading: boolean;
  error: string | null;
  defaultUsername?: string;
};

function PasswordField({ error }: { error?: string }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <TextField name="password" type={visible ? 'text' : 'password'} isInvalid={Boolean(error)}>
      <Label>Mot de passe</Label>
      <InputGroup className={fieldClass}>
        <InputGroup.Input className="h-full w-full" placeholder="Votre mot de passe" autoComplete="current-password" />
        <InputGroup.Suffix className="pe-2">
          <Button isIconOnly size="sm" variant="ghost" className="min-h-0!" onPress={() => setVisible(!visible)}
            aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
            <Icon className="size-4" aria-hidden />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
      <FieldError>{error}</FieldError>
    </TextField>
  );
}

function RememberMe({ defaultSelected }: { defaultSelected: boolean }) {
  return (
    <Checkbox name="remember" value="on" defaultSelected={defaultSelected}>
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Se souvenir de mon pseudo
      </Checkbox.Content>
    </Checkbox>
  );
}

export function LoginForm({ onSubmit, loading, error, defaultUsername = '' }: LoginFormProps) {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = credentialsSchema.safeParse(Object.fromEntries(data));
    setFieldErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
    if (result.success) onSubmit({ ...result.data, remember: data.has('remember') });
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={loading} className="flex flex-col gap-4">
      <TextField name="username" defaultValue={defaultUsername} isInvalid={Boolean(fieldErrors.username)}>
        <Label>Pseudo</Label>
        <Input className={fieldClass} placeholder="Votre pseudo" autoComplete="username" />
        <FieldError>{fieldErrors.username?.[0]}</FieldError>
      </TextField>
      <PasswordField error={fieldErrors.password?.[0]} />
      <RememberMe defaultSelected={defaultUsername !== ''} />
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <Button type="submit" fullWidth isPending={loading} className="h-12! rounded-xl! text-base font-semibold">
        {loading && <Spinner color="current" size="sm" />}
        {loading ? 'Connexion en cours' : 'Se connecter'}
      </Button>
    </form>
  );
}
