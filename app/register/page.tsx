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

export default function RegisterPage() {
  const router = useRouter();
  const { user, loading, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePassword = (password: string) => {
  const errors = [];

  if (password.length < 8) {
    errors.push("8 caractères minimum");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("1 majuscule");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("1 minuscule");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("1 chiffre");
  }

  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.push("1 caractère spécial");
  }

  return errors;
};

const passwordErrors = validatePassword(password);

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
      // Extract nom/prenom from email for demo
      const [localPart] = email.split('@');
      const nom = localPart.charAt(0).toUpperCase() + localPart.slice(1);
      await register(
        nom,
        email,
        password
      );
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de inscription');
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
            Inscription
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-label="Formulaire d'inscription"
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
                aria-label="Adresse e-mail"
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
                aria-label="Mot de passe"
                autoComplete="new-password"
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

              {password && (
                <div
                  className="mt-2 space-y-1 text-[11px]"
                  aria-live="polite"
                >
                  <div
                    className={
                      password.length >= 8
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 8 caractères minimum
                  </div>

                  <div
                    className={
                      /[A-Z]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 majuscule
                  </div>

                  <div
                    className={
                      /[a-z]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 minuscule
                  </div>

                  <div
                    className={
                      /[0-9]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 chiffre
                  </div>

                  <div
                    className={
                      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 caractère spécial
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                aria-live="assertive"
                className="text-xs text-red-500"
              >
                {error}
              </div>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label="Créer un compte"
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
                  ? "Inscription..."
                  : "S'inscrire"}
              </button>
            </div>
          </form>

          <p className="mt-32 text-[10px] text-center text-black">
            Déjà inscrit ?{" "}
            <Link
              href="/login"
              aria-label="Aller à la page de connexion"
              className="text-[#D85F0E] hover:underline"
            >
              Se connecter
            </Link>
          </p>

        </div>

      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block flex-1 relative">
        <img
          src="img-register.jpg"
          alt="Illustration de la page d'inscription"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
