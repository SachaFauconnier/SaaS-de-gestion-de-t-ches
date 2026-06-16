'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(
    user?.name || ''
  );

  const [email, setEmail] = useState(
    user?.email || ''
  );

  const [password, setPassword] =
    useState('');

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [message, setMessage] =
  useState('');

const validatePassword = (
  password: string
) => {
  const errors = [];

  if (password.length < 8) {
    errors.push(
      "8 caractères minimum"
    );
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

  if (
    !/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(
      password
    )
  ) {
    errors.push(
      "1 caractère spécial"
    );
  }

  return errors;
};

const passwordErrors =
  validatePassword(password);

const handleSubmit = async (
  e: React.FormEvent
) => {

  e.preventDefault();

  setIsSubmitting(true);
  setMessage('');

  if (
  password &&
  passwordErrors.length > 0
) {
  setMessage(
    "Le mot de passe ne respecte pas les critères"
  );

  setIsSubmitting(false);

  return;
}



  try {

    if (password) {

      await updateProfile({
        name,
        email,
        password,
      });

    } else {

      await updateProfile({
        name,
        email,
      });

    }

    setMessage(
      'Informations mises à jour avec succès'
    );

  } catch (error) {

    setMessage(
      'Erreur lors de la mise à jour'
    );

  } finally {

    setIsSubmitting(false);

  }
};

  

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Redirection...
      </div>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-6">

          <div className="mb-6">
            <h1 className="text-lg font-semibold text-foreground">
              Mon compte
            </h1>

            <p className="text-sm text-muted-foreground">
              {user.name}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-label="Formulaire de modification du profil"
          >

            <div>
              <label
                htmlFor="name"
                className="block text-xs text-muted-foreground mb-2"
              >
                Nom complet
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                aria-label="Nom complet"
                autoComplete="name"
                className="w-full px-4 py-3 bg-muted border-0 rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs text-muted-foreground mb-2"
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
                aria-label="Adresse e-mail"
                autoComplete="email"
                className="w-full px-4 py-3 bg-muted border-0 rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs text-muted-foreground mb-2"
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
                placeholder="********"
                aria-label="Nouveau mot de passe"
                autoComplete="new-password"
                className="w-full px-4 py-3 bg-muted border-0 rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {message && (
              <p
                role="alert"
                aria-live="polite"
                className={`text-sm ${
                  message.includes('succès')
                    ? 'text-green-600'
                    : 'text-destructive'
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              aria-label="Modifier les informations du compte"
              className="bg-foreground text-background px-6 py-3 rounded-[12px] text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSubmitting
                ? 'Enregistrement...'
                : 'Modifier les informations'}
            </button>

          </form>
        </div>
      </div>
    </AppLayout>
  );
}