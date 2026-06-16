'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

function Logo() {
  return (
    <img
      src="/logo-orange.png"
      alt="Abricot"
      className="h-6 w-auto"
    />
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { user, loading, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Identifiants invalides');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || user) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#FF7A00] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex flex-1 items-center justify-center bg-white">

        <div className="w-full max-w-[260px]">

          <h1 className="text-[24px] font-semibold text-[#D85F0E] text-center mb-10">
            Connexion
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-label="Formulaire de connexion"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] text-black mb-2"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
                aria-required="true"
                autoComplete="email"
                className="
                  w-full
                  h-8
                  px-3
                  border
                  border-[#E5E5E5]
                  rounded
                  bg-white
                  text-sm
                  focus:outline-none
                  focus:border-[#D85F0E]
                "
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[11px] text-black mb-2"
              >
                Mot de passe
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
                aria-required="true"
                autoComplete="current-password"
                className="
                  w-full
                  h-8
                  px-3
                  border
                  border-[#E5E5E5]
                  rounded
                  bg-white
                  text-sm
                  focus:outline-none
                  focus:border-[#D85F0E]
                "
              />
            </div>

            {error && (
              <div
                className="text-xs text-red-500"
                role="alert"
                aria-live="polite"
              >
                {error}
              </div>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label="Se connecter"
                className="
                  w-[115px]
                  h-[34px]
                  bg-[#1E1E22]
                  text-white
                  text-xs
                  rounded-md
                  hover:opacity-90
                  transition-opacity
                  disabled:opacity-50
                "
              >
                {isSubmitting
                  ? "Connexion..."
                  : "Se connecter"}
              </button>
            </div>

            <div className="text-center pt-1">
              <Link
                href="#"
                aria-label="Mot de passe oublié"
                className="text-[10px] text-[#D85F0E] hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>

          </form>

          <p className="mt-24 text-[10px] text-center text-black">
            Pas encore de compte ?
            {" "}
            <Link
              href="/register"
              aria-label="Créer un compte"
              className="text-[#D85F0E] hover:underline"
            >
              Créer un compte
            </Link>
          </p>

        </div>

      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block flex-1 relative">
        <img
          src="/img-login.jpg"
          alt="Illustration de l'application Abricot"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
