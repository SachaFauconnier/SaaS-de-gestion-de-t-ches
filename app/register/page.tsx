'use client';

/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| HOOKS REACT
|--------------------------------------------------------------------------
|
| useState :
| Gestion des états locaux.
|
| useEffect :
| Exécute du code lors du chargement
| ou lorsqu'une dépendance change.
|
*/

import { useState, useEffect } from 'react';

/*
|--------------------------------------------------------------------------
| ROUTER NEXT.JS
|--------------------------------------------------------------------------
|
| Permet la navigation programmatique.
|
| Exemple :
|
| router.push('/dashboard')
|
*/

import { useRouter } from 'next/navigation';

/*
|--------------------------------------------------------------------------
| CONTEXTE D'AUTHENTIFICATION
|--------------------------------------------------------------------------
|
| Fournit :
|
| user
| loading
| register()
|
*/

import { useAuth } from '@/contexts/AuthContext';

/*
|--------------------------------------------------------------------------
| COMPOSANT LINK
|--------------------------------------------------------------------------
|
| Navigation Next.js sans rechargement.
|
*/

import Link from 'next/link';

/*
|--------------------------------------------------------------------------
| COMPOSANT LOGO
|--------------------------------------------------------------------------
|
| Petit composant réutilisable affichant
| le logo de l'application.
|
| Utilisé dans la page d'inscription.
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
| PAGE INSCRIPTION
|--------------------------------------------------------------------------
|
| Permet à un utilisateur de :
|
| - créer un compte
| - saisir email
| - saisir mot de passe
|
| Puis :
|
| register()
|
| est appelé via AuthContext.
|
*/

export default function RegisterPage() {

  /*
  |--------------------------------------------------------------------------
  | ROUTER
  |--------------------------------------------------------------------------
  |
  | Utilisé pour rediriger après inscription.
  |
  */

  const router = useRouter();

  /*
  |--------------------------------------------------------------------------
  | AUTH CONTEXT
  |--------------------------------------------------------------------------
  |
  | user :
  | utilisateur connecté
  |
  | loading :
  | état de chargement auth
  |
  | register :
  | fonction d'inscription
  |
  */

  const {
    user,
    loading,
    register
  } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | EMAIL
  |--------------------------------------------------------------------------
  |
  | Champ email du formulaire.
  |
  */

  const [email, setEmail] =
    useState('');

  /*
  |--------------------------------------------------------------------------
  | PASSWORD
  |--------------------------------------------------------------------------
  |
  | Champ mot de passe.
  |
  */

  const [password, setPassword] =
    useState('');

  /*
  |--------------------------------------------------------------------------
  | ERROR
  |--------------------------------------------------------------------------
  |
  | Message affiché à l'utilisateur
  | en cas d'échec.
  |
  */

  const [error, setError] =
    useState('');

  /*
  |--------------------------------------------------------------------------
  | ÉTAT DE SOUMISSION
  |--------------------------------------------------------------------------
  |
  | Sert à :
  |
  | - désactiver le bouton
  | - afficher un chargement
  |
  */

  const [
    isSubmitting,
    setIsSubmitting
  ] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | VALIDATION MOT DE PASSE
  |--------------------------------------------------------------------------
  |
  | Vérifie :
  |
  | ✓ 8 caractères minimum
  | ✓ 1 majuscule
  | ✓ 1 minuscule
  | ✓ 1 chiffre
  | ✓ 1 caractère spécial
  |
  | Retour :
  |
  | []
  |
  | ou
  |
  | [
  |   "1 majuscule",
  |   "1 chiffre"
  | ]
  |
  */

  const validatePassword = (
    password: string
  ) => {

    const errors = [];

    /*
    --------------------------------------------------------------
    Longueur minimale
    --------------------------------------------------------------
    */

    if (password.length < 8) {

      errors.push(
        "8 caractères minimum"
      );

    }

    /*
    --------------------------------------------------------------
    Majuscule
    --------------------------------------------------------------
    */

    if (!/[A-Z]/.test(password)) {

      errors.push(
        "1 majuscule"
      );

    }

    /*
    --------------------------------------------------------------
    Minuscule
    --------------------------------------------------------------
    */

    if (!/[a-z]/.test(password)) {

      errors.push(
        "1 minuscule"
      );

    }

    /*
    --------------------------------------------------------------
    Chiffre
    --------------------------------------------------------------
    */

    if (!/[0-9]/.test(password)) {

      errors.push(
        "1 chiffre"
      );

    }

    /*
    --------------------------------------------------------------
    Caractère spécial
    --------------------------------------------------------------
    */

    if (
      !/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(
        password
      )
    ) {

      errors.push(
        "1 caractère spécial"
      );

    }

    /*
    --------------------------------------------------------------
    Retour des erreurs
    --------------------------------------------------------------
    */

    return errors;
  };

  /*
  |--------------------------------------------------------------------------
  | ERREURS MOT DE PASSE
  |--------------------------------------------------------------------------
  |
  | Recalculé à chaque frappe.
  |
  | Exemple :
  |
  | Mot de passe :
  | "bonjour"
  |
  | Résultat :
  |
  | [
  |   "1 majuscule",
  |   "1 chiffre",
  |   "1 caractère spécial"
  | ]
  |
  */

  const passwordErrors =
    validatePassword(password);

/*
|--------------------------------------------------------------------------
| REDIRECTION AUTOMATIQUE
|--------------------------------------------------------------------------
|
| Cette logique empêche un utilisateur déjà connecté
| d'accéder à la page d'inscription.
|
| Cas :
|
| utilisateur connecté
| → redirection dashboard
|
| utilisateur non connecté
| → reste sur la page
|
*/

useEffect(() => {

  /*
  |--------------------------------------------------------------------------
  | Vérification authentification
  |--------------------------------------------------------------------------
  */

  if (!loading && user) {

    /*
    --------------------------------------------------------------
    Redirection
    --------------------------------------------------------------

    Dashboard principal.

    --------------------------------------------------------------
    */

    router.push('/dashboard');
  }

}, [user, loading, router]);

/*
|--------------------------------------------------------------------------
| SOUMISSION DU FORMULAIRE
|--------------------------------------------------------------------------
|
| Déclenchée lorsque l'utilisateur clique
| sur "Créer un compte".
|
*/

const handleSubmit = async (
  e: React.FormEvent
) => {

  /*
  |--------------------------------------------------------------------------
  | Empêche le rechargement
  |--------------------------------------------------------------------------
  */

  e.preventDefault();

  /*
  |--------------------------------------------------------------------------
  | Réinitialisation erreur
  |--------------------------------------------------------------------------
  */

  setError('');

  /*
  |--------------------------------------------------------------------------
  | Début chargement
  |--------------------------------------------------------------------------
  */

  setIsSubmitting(true);

  try {

    /*
    |--------------------------------------------------------------------------
    | GÉNÉRATION DU NOM
    |--------------------------------------------------------------------------
    |
    | Pour le mode démo.
    |
    | Exemple :
    |
    | email :
    | pierre@gmail.com
    |
    | devient :
    | Pierre
    |
    */

    const [localPart] =
      email.split('@');

    const nom =
      localPart.charAt(0).toUpperCase()
      +
      localPart.slice(1);

    /*
    |--------------------------------------------------------------------------
    | INSCRIPTION
    |--------------------------------------------------------------------------
    |
    | Fonction fournie par :
    |
    | useAuth()
    |
    */

    await register(
      nom,
      email,
      password
    );

    /*
    |--------------------------------------------------------------------------
    | SUCCÈS
    |--------------------------------------------------------------------------
    |
    | Redirection dashboard.
    |
    */

    router.push('/dashboard');

  } catch (err) {

    /*
    |--------------------------------------------------------------------------
    | GESTION ERREUR
    |--------------------------------------------------------------------------
    |
    | Si l'erreur est une Error JS :
    | → affiche son message
    |
    | Sinon :
    | → message générique
    |
    */

    setError(

      err instanceof Error

        ? err.message

        : 'Erreur lors de inscription'

    );

  } finally {

    /*
    |--------------------------------------------------------------------------
    | Fin chargement
    |--------------------------------------------------------------------------
    */

    setIsSubmitting(false);
  }
};

/*
|--------------------------------------------------------------------------
| ÉCRAN DE CHARGEMENT
|--------------------------------------------------------------------------
|
| Affiché lorsque :
|
| loading === true
|
| OU
|
| utilisateur déjà connecté
|
| Dans ce cas le useEffect va rediriger.
|
*/

if (loading || user) {

  return (

    <div
      className="
        flex
        h-screen
        items-center
        justify-center
        bg-background
      "
    >

      {/* ----------------------------------------------------------
          Spinner de chargement
         ----------------------------------------------------------

         Animation Tailwind :
         animate-spin

         Couleur :
         orange Abricot

      ---------------------------------------------------------- */}

      <div
        className="
          h-8 w-8
          animate-spin
          rounded-full
          border-4
          border-[#FF7A00]
          border-t-transparent
        "
      />

    </div>
  );
}

  /*
|--------------------------------------------------------------------------
| RENDU DE LA PAGE D'INSCRIPTION
|--------------------------------------------------------------------------
|
| Structure générale :
|
| RegisterPage
│
├── Partie gauche
│   ├── Titre
│   ├── Formulaire
│   │   ├── Email
│   │   ├── Mot de passe
│   │   ├── Validation temps réel
│   │   ├── Message erreur
│   │   └── Bouton inscription
│   │
│   └── Lien connexion
│
└── Partie droite
    └── Image décorative
|
*/

return (

    /*
    |--------------------------------------------------------------------------
    | CONTENEUR PRINCIPAL
    |--------------------------------------------------------------------------
    |
    | min-h-screen :
    | prend toute la hauteur.
    |
    | flex :
    | découpe l'écran en 2 colonnes.
    |
    */

    <div className="min-h-screen flex">

      {/* ============================================================
          COLONNE GAUCHE
        ============================================================

        Contient :
        - titre
        - formulaire
        - lien connexion

      ============================================================ */}

      <div className="flex flex-1 items-center justify-center bg-white">

        {/* ----------------------------------------------------------
            Largeur maximale du formulaire
          ---------------------------------------------------------- */}

        <div className="w-full max-w-[260px]">

          {/* ========================================================
              TITRE
            ======================================================== */}

          <h1
            className="
              text-[24px]
              font-semibold
              text-[#D85F0E]
              text-center
              mb-10
            "
          >
            Inscription
          </h1>

          {/* ========================================================
              FORMULAIRE
            ========================================================

            Soumission :
            handleSubmit()

          ======================================================== */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-label="Formulaire d'inscription"
          >

            {/* ======================================================
                CHAMP EMAIL
              ====================================================== */}

            <div>

              <label
                htmlFor="email"
                className="
                  block
                  text-[11px]
                  text-black
                  mb-2
                "
              >
                Email
              </label>

              <input
                id="email"
                type="email"

                /*
                ------------------------------------------------------
                État React
                ------------------------------------------------------
                */

                value={email}

                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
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

            {/* ======================================================
                CHAMP MOT DE PASSE
              ====================================================== */}

            <div>

              <label
                htmlFor="password"
                className="
                  block
                  text-[11px]
                  text-black
                  mb-2
                "
              >
                Mot de passe
              </label>

              <input
                id="password"
                type="password"

                value={password}

                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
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

              {/* ====================================================
                  VALIDATION TEMPS RÉEL
                ====================================================

                Affichée uniquement si
                l'utilisateur commence à saisir.

              ==================================================== */}

              {password && (

                <div
                  className="
                    mt-2
                    space-y-1
                    text-[11px]
                  "
                  aria-live="polite"
                >

                  {/* ----------------------------------------------
                      RÈGLE 1
                    ---------------------------------------------- */}

                  <div
                    className={
                      password.length >= 8
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 8 caractères minimum
                  </div>

                  {/* ----------------------------------------------
                      RÈGLE 2
                    ---------------------------------------------- */}

                  <div
                    className={
                      /[A-Z]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 majuscule
                  </div>

                  {/* ----------------------------------------------
                      RÈGLE 3
                    ---------------------------------------------- */}

                  <div
                    className={
                      /[a-z]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 minuscule
                  </div>

                  {/* ----------------------------------------------
                      RÈGLE 4
                    ---------------------------------------------- */}

                  <div
                    className={
                      /[0-9]/.test(password)
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 chiffre
                  </div>

                  {/* ----------------------------------------------
                      RÈGLE 5
                    ---------------------------------------------- */}

                  <div
                    className={
                      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(
                        password
                      )
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    ✓ 1 caractère spécial
                  </div>

                </div>

              )}

            </div>

            {/* ======================================================
                MESSAGE D'ERREUR
              ======================================================

              Exemple :

              Email déjà utilisé

            ====================================================== */}

            {error && (

              <div
                role="alert"
                aria-live="assertive"
                className="
                  text-xs
                  text-red-500
                "
              >
                {error}
              </div>

            )}

            {/* ======================================================
                BOUTON INSCRIPTION
              ====================================================== */}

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

          {/* ========================================================
              LIEN CONNEXION
            ========================================================

            COMPOSANT UTILISÉ :

            <Link />

            Navigation :
            /login

          ======================================================== */}

          <p
            className="
              mt-32
              text-[10px]
              text-center
              text-black
            "
          >

            Déjà inscrit ?{" "}

            <Link
              href="/login"

              aria-label="Aller à la page de connexion"

              className="
                text-[#D85F0E]
                hover:underline
              "
            >
              Se connecter
            </Link>

          </p>

        </div>

      </div>

      {/* ============================================================
          COLONNE DROITE
        ============================================================

        Image décorative.

        Visible uniquement
        sur écran large (lg).

      ============================================================ */}

      <div
        className="
          hidden
          lg:block
          flex-1
          relative
        "
      >

        <img
          src="img-register.jpg"

          alt="Illustration de la page d'inscription"

          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
        />

      </div>

    </div>
  );
}
