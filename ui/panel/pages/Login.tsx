'use client';

import { useState } from 'react';
import { Card } from '@heroui/react';
import { Montserrat } from 'next/font/google';
import { LoginForm, type LoginCredentials } from '../../../components/admin/login-form';
import { StudioIllustration } from '../../../components/admin/studio-illustration';
import Management from '../utils/Management';

const montserrat = Montserrat({ subsets: ['latin'] });
const REMEMBERED_USERNAME_KEY = 'museautop.admin.username';

function BrandPanel() {
  return (
    <aside className="relative hidden flex-col items-center gap-4 px-[clamp(1.5rem,3.5vw,3rem)] pt-[clamp(2rem,7vh,4rem)] pb-6 text-white md:flex">
      <svg viewBox="0 0 470 630" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
        <path fill="#12172d" d="M95 0H375C440 0 463 20 466 80Q474 315 466 550C463 610 440 630 375 630H95C30 630 7 610 4 550Q-4 315 4 80C7 20 30 0 95 0Z" />
      </svg>
      <div className="relative flex flex-col gap-4">
        <h2 className="text-[clamp(1.375rem,2.6vw,2rem)]! leading-tight! font-bold">Pilotez Mus Au Top depuis un seul espace</h2>
        <p className="text-sm leading-6 text-white/90">Articles, punchlines et équipe : tout se gère depuis votre tableau de bord.</p>
      </div>
      <div className="relative min-h-40 w-full flex-1">
        <StudioIllustration className="absolute inset-0 size-full" />
      </div>
    </aside>
  );
}

function Welcome() {
  return (
    <Card.Header className="items-center gap-1 text-center">
      <img src="/assets/logo.png" alt="Mus Au Top" className="size-[clamp(3.5rem,10vh,5rem)]" />
      <Card.Title className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-black">Bon retour</Card.Title>
      <Card.Description className="text-sm">Connectez-vous à votre compte</Card.Description>
    </Card.Header>
  );
}

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Login only renders in the browser, after the session check in Home.
  const [rememberedUsername] = useState(() => localStorage.getItem(REMEMBERED_USERNAME_KEY) ?? '');

  async function connect({ username, password, remember }: LoginCredentials) {
    setLoading(true);
    setError(null);
    try {
      await Management.connect(username, password);
      if (remember) localStorage.setItem(REMEMBERED_USERNAME_KEY, username);
      else localStorage.removeItem(REMEMBERED_USERNAME_KEY);
      location.href = '/cmgr';
    } catch (reason) {
      setError(typeof reason === 'string' ? reason : 'La connexion a échoué. Réessayez.');
      setLoading(false);
    }
  }

  return (
    <main className={`admin-theme ${montserrat.className} flex min-h-dvh items-center justify-center bg-[#eeeef0] p-4 sm:p-8`}>
      <Card className="grid w-full max-w-md grid-cols-1 gap-0 rounded-3xl bg-white bg-[radial-gradient(circle_at_100%_0%,#d3bcff_0,transparent_30%),radial-gradient(circle_at_0%_100%,#e3ebff_0,transparent_30%)] p-5 shadow-2xl shadow-black/10 md:min-h-[min(40rem,calc(100dvh-3rem))] md:max-w-[min(64rem,100%)] md:grid-cols-2 md:p-[clamp(1rem,3vw,2.75rem)]">
        <BrandPanel />
        <Card.Content className="mx-auto w-full max-w-sm justify-center gap-[clamp(1rem,3vh,2rem)] py-2 md:pl-[clamp(1rem,3vw,2.75rem)]">
          <Welcome />
          <LoginForm onSubmit={connect} loading={loading} error={error} defaultUsername={rememberedUsername} />
        </Card.Content>
      </Card>
    </main>
  );
}
