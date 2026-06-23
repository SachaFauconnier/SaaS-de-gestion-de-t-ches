'use client';
/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
|
| Importation :
| - des hooks React
| - de la navigation Next.js
| - du contexte d'authentification
| - des composants nécessaires à la page
|
*/

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

/*
|--------------------------------------------------------------------------
| LOGO
|--------------------------------------------------------------------------
|
| Affiche le logo de l'application
| sur la page de connexion.
|
*/

function Logo() {
  return (
    <img
      src="/logo-orange.png"
      alt="Abricot"
      className="h-6 w-auto"
    />
  );
}

/*
|--------------------------------------------------------------------------
| PAGE DE CONNEXION
|--------------------------------------------------------------------------
|
| Permet à un utilisateur :
| - de saisir ses identifiants
| - de se connecter
| - d'être redirigé vers son tableau de bord
|
*/

export default function LoginPage() {

  /*
  |--------------------------------------------------------------------------
  | NAVIGATION
  |--------------------------------------------------------------------------
  */

  const router = useRouter();

  /*
  |--------------------------------------------------------------------------
  | AUTHENTIFICATION
  |--------------------------------------------------------------------------
  |
  | Récupération :
  | - de l'utilisateur connecté
  | - de l'état de chargement
  | - de la fonction de connexion
  |
  */

  const {
    user,
    loading,
    login
  } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | ÉTATS DU FORMULAIRE
  |--------------------------------------------------------------------------
  */

  /*
  | Adresse email saisie.
  */

  const [email, setEmail] =
    useState('');

  /*
  | Mot de passe saisi.
  */

  const [password, setPassword] =
    useState('');

  /*
  | Message d'erreur éventuel.
  */

  const [error, setError] =
    useState('');

  /*
  | État d'envoi du formulaire.
  */

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | REDIRECTION AUTOMATIQUE
  |--------------------------------------------------------------------------
  |
  | Si l'utilisateur est déjà connecté,
  | il est automatiquement redirigé vers
  | le tableau de bord.
  |
  */

  useEffect(() => {

    if (!loading && user) {

      router.push('/dashboard');

    }

  }, [
    user,
    loading,
    router
  ]);

  /*
  |--------------------------------------------------------------------------
  | SOUMISSION DU FORMULAIRE
  |--------------------------------------------------------------------------
  |
  | Vérifie les identifiants puis
  | connecte l'utilisateur.
  |
  */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setError('');
    setIsSubmitting(true);

    try {

      await login(
        email,
        password
      );

      router.push('/dashboard');

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Identifiants invalides'
      );

    } finally {

      setIsSubmitting(false);

    }
  };

  /*
  |--------------------------------------------------------------------------
  | ÉCRAN DE CHARGEMENT
  |--------------------------------------------------------------------------
  |
  | Affiché pendant :
  | - la vérification de session
  | - la récupération de l'utilisateur
  |
  */

  if (loading || user) {

    return (

      <div className="flex h-screen items-center justify-center bg-background">

        <div
          className="h-8 w-8 animate-spin rounded-full border-4 border-[#FF7A00] border-t-transparent"
        />

      </div>

    );
  }

  return (

    <div className="min-h-screen flex">

      {/*
      |--------------------------------------------------------------------------
      | FORMULAIRE DE CONNEXION
      |--------------------------------------------------------------------------
      |
      | Partie gauche de la page.
      |
      | Permet :
      | - la saisie des identifiants
      | - la connexion de l'utilisateur
      | - l'accès à l'inscription
      |
      */}

      <div className="flex flex-1 items-center justify-center bg-white">

        <div className="w-full max-w-[260px]">

          {/*
          |--------------------------------------------------------------------------
          | TITRE
          |--------------------------------------------------------------------------
          */}

          <h1 className="text-[24px] font-semibold text-[#D85F0E] text-center mb-10">
            Connexion
          </h1>

          {/*
          |--------------------------------------------------------------------------
          | FORMULAIRE
          |--------------------------------------------------------------------------
          |
          | Permet à l'utilisateur :
          | - de saisir son email
          | - de saisir son mot de passe
          | - de se connecter
          |
          */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-label="Formulaire de connexion"
          >

            {/*
            |--------------------------------------------------------------------------
            | EMAIL
            |--------------------------------------------------------------------------
            */}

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

            {/*
            |--------------------------------------------------------------------------
            | MOT DE PASSE
            |--------------------------------------------------------------------------
            */}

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

            {/*
            |--------------------------------------------------------------------------
            | MESSAGE D'ERREUR
            |--------------------------------------------------------------------------
            |
            | Affiché si :
            | - les identifiants sont incorrects
            | - la connexion échoue
            |
            */}

            {error && (

              <div
                className="text-xs text-red-500"
                role="alert"
                aria-live="polite"
              >
                {error}
              </div>

            )}

            {/*
            |--------------------------------------------------------------------------
            | BOUTON DE CONNEXION
            |--------------------------------------------------------------------------
            */}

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

            {/*
            |--------------------------------------------------------------------------
            | MOT DE PASSE OUBLIÉ
            |--------------------------------------------------------------------------
            */}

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

          {/*
          |--------------------------------------------------------------------------
          | LIEN D'INSCRIPTION
          |--------------------------------------------------------------------------
          |
          | Redirection vers la page
          | de création de compte.
          |
          */}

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

      {/*
      |--------------------------------------------------------------------------
      | ILLUSTRATION
      |--------------------------------------------------------------------------
      |
      | Partie droite de la page.
      |
      | Affichée uniquement sur desktop.
      |
      */}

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
