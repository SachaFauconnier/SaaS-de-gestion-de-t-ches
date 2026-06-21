'use client';

/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

/*
| Hook React permettant de gérer l'état local.
*/

import { useState } from 'react';

/*
| Contexte d'authentification.
|
| Fournit :
| - user
| - updateProfile()
|
*/

import { useAuth } from '@/contexts/AuthContext';

/*
| Layout principal de l'application.
|
| Affiche :
| - Header
| - Footer
| - contenu central
|
*/

import { AppLayout } from '@/components/layout/AppLayout';

/*
|--------------------------------------------------------------------------
| PAGE PROFIL
|--------------------------------------------------------------------------
|
| Permet :
|
| - modifier son nom
| - modifier son email
| - modifier son mot de passe
|
*/

export default function ProfilePage() {

  /*
  |--------------------------------------------------------------------------
  | AUTHENTIFICATION
  |--------------------------------------------------------------------------
  |
  | user :
  | utilisateur connecté
  |
  | updateProfile :
  | fonction de mise à jour
  |
  */

  const { user, updateProfile } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | CHAMPS DU FORMULAIRE
  |--------------------------------------------------------------------------
  */

  /*
  | Nom affiché dans le champ.
  */

  const [name, setName] = useState(
    user?.name || ''
  );

  /*
  | Email affiché dans le champ.
  */

  const [email, setEmail] = useState(
    user?.email || ''
  );

  /*
  | Nouveau mot de passe.
  */

  const [password, setPassword] =
    useState('');

  /*
  |--------------------------------------------------------------------------
  | ÉTAT DE CHARGEMENT
  |--------------------------------------------------------------------------
  |
  | Sert à :
  |
  | - désactiver le bouton
  | - afficher "Enregistrement..."
  |
  */

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | MESSAGE UTILISATEUR
  |--------------------------------------------------------------------------
  |
  | Affiche :
  |
  | - succès
  | - erreur
  |
  */

  const [message, setMessage] =
    useState('');

/*
|--------------------------------------------------------------------------
| VALIDATION DU MOT DE PASSE
|--------------------------------------------------------------------------
|
| Vérifie :
|
| - longueur
| - majuscule
| - minuscule
| - chiffre
| - caractère spécial
|
| Retourne un tableau d'erreurs.
|
*/

const validatePassword = (
  password: string
) => {

  const errors = [];

  /*
  |--------------------------------------------------------------------------
  | LONGUEUR MINIMALE
  |--------------------------------------------------------------------------
  */

  if (password.length < 8) {
    errors.push(
      "8 caractères minimum"
    );
  }

  /*
  |--------------------------------------------------------------------------
  | MAJUSCULE
  |--------------------------------------------------------------------------
  */

  if (!/[A-Z]/.test(password)) {
    errors.push("1 majuscule");
  }

  /*
  |--------------------------------------------------------------------------
  | MINUSCULE
  |--------------------------------------------------------------------------
  */

  if (!/[a-z]/.test(password)) {
    errors.push("1 minuscule");
  }

  /*
  |--------------------------------------------------------------------------
  | CHIFFRE
  |--------------------------------------------------------------------------
  */

  if (!/[0-9]/.test(password)) {
    errors.push("1 chiffre");
  }

  /*
  |--------------------------------------------------------------------------
  | CARACTÈRE SPÉCIAL
  |--------------------------------------------------------------------------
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

  return errors;
};

/*
|--------------------------------------------------------------------------
| CALCUL DES ERREURS
|--------------------------------------------------------------------------
|
| Recalculé à chaque frappe.
|
*/

const passwordErrors =
  validatePassword(password);

/*
|--------------------------------------------------------------------------
| ENREGISTREMENT DU PROFIL
|--------------------------------------------------------------------------
|
| Déclenché lors du submit.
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
  | Début chargement
  |--------------------------------------------------------------------------
  */

  setIsSubmitting(true);
  setMessage('');

  /*
  |--------------------------------------------------------------------------
  | VALIDATION MOT DE PASSE
  |--------------------------------------------------------------------------
  |
  | Si un mot de passe est renseigné,
  | il doit respecter tous les critères.
  |
  */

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

    /*
    |--------------------------------------------------------------------------
    | CAS 1
    |--------------------------------------------------------------------------
    |
    | L'utilisateur change aussi son mot de passe.
    |
    */

    if (password) {

      await updateProfile({
        name,
        email,
        password,
      });

    } else {

      /*
      |--------------------------------------------------------------------------
      | CAS 2
      |--------------------------------------------------------------------------
      |
      | Mise à jour simple.
      |
      */

      await updateProfile({
        name,
        email,
      });

    }

    /*
    |--------------------------------------------------------------------------
    | SUCCÈS
    |--------------------------------------------------------------------------
    */

    setMessage(
      'Informations mises à jour avec succès'
    );

  } catch (error) {

    /*
    |--------------------------------------------------------------------------
    | ERREUR BACKEND
    |--------------------------------------------------------------------------
    */

    setMessage(
      'Erreur lors de la mise à jour'
    );

  } finally {

    /*
    |--------------------------------------------------------------------------
    | Fin du chargement
    |--------------------------------------------------------------------------
    */

    setIsSubmitting(false);

  }
};

  

/*
|--------------------------------------------------------------------------
| PROTECTION
|--------------------------------------------------------------------------
|
| Si aucun utilisateur n'est connecté :
|
| affichage temporaire
| pendant la redirection.
|
*/

if (!user) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      Redirection...
    </div>
  );
}

  return (
    /*
|--------------------------------------------------------------------------
| APPLAYOUT
|--------------------------------------------------------------------------
|
| Composant utilisé :
|
| <AppLayout>
|
| Affiche :
| - Header
| - Footer
| - contenu principal
|
*/

      <AppLayout>

        /*
        |--------------------------------------------------------------------------
        | CONTENEUR CENTRÉ
        |--------------------------------------------------------------------------
        */

        <div className="max-w-2xl mx-auto">

          /*
          |--------------------------------------------------------------------------
          | CARTE PRINCIPALE
          |--------------------------------------------------------------------------
          |
          | Utilisée comme panneau profil.
          |
          */

          <div className="bg-card border border-border rounded-xl p-6">

            /*
            |--------------------------------------------------------------------------
            | EN-TÊTE
            |--------------------------------------------------------------------------
            */

            <h1>
              Mon compte
            </h1>

            <p>
              {user.name}
            </p>

            /*
            |--------------------------------------------------------------------------
            | FORMULAIRE
            |--------------------------------------------------------------------------
            */

            <form>

              /*
              --------------------------------------------------------------
              Champ Nom
              --------------------------------------------------------------
              */

              <input
                id="name"
                type="text"
                value={name}
              />

              /*
              --------------------------------------------------------------
              Champ Email
              --------------------------------------------------------------
              */

              <input
                id="email"
                type="text"
                value={email}
              />

              /*
              --------------------------------------------------------------
              Champ Mot de passe
              --------------------------------------------------------------
              */

              <input
                id="password"
                type="password"
                value={password}
              />

              /*
              --------------------------------------------------------------
              Message succès / erreur
              --------------------------------------------------------------
              */

              {message && (
                <p>
                  {message}
                </p>
              )}

              /*
              --------------------------------------------------------------
              Bouton principal
              --------------------------------------------------------------
              */

              <button type="submit">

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