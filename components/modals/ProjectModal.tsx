'use client';

  /*
  |--------------------------------------------------------------------------
  | IMPORTS
  |--------------------------------------------------------------------------
  |
  | useState :
  | Permet de stocker un état local dans le composant.
  |
  | useEffect :
  | Permet d'exécuter du code lorsqu'une donnée change
  | (chargement initial, recherche utilisateur, etc.).
  |
  */

  import { useState, useEffect } from 'react';

  /*
  |--------------------------------------------------------------------------
  | API
  |--------------------------------------------------------------------------
  |
  | usersApi.search()
  | Permet de rechercher des utilisateurs via le backend.
  |
  */

  import { usersApi } from '@/lib/api';

  /*
  |--------------------------------------------------------------------------
  | TYPES TYPESCRIPT
  |--------------------------------------------------------------------------
  |
  | Project :
  | Représente un projet complet.
  |
  | User :
  | Représente un utilisateur.
  |
  */

  import type { Project, User } from '@/types';

  /*
  |--------------------------------------------------------------------------
  | PROPS DU COMPOSANT
  |--------------------------------------------------------------------------
  |
  | isOpen :
  | Indique si la modale est ouverte.
  |
  | onClose :
  | Fonction appelée lors de la fermeture.
  |
  | onSubmit :
  | Fonction appelée lors de la création/modification.
  |
  | mode :
  | "create" ou "edit"
  |
  | initialData :
  | Projet existant lorsqu'on est en mode édition.
  |
  */

  interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;

    onSubmit: (data: {
      name: string;
      description: string;
      contributors: string[];
    }) => Promise<void>;

    mode: 'create' | 'edit';

    initialData?: Project;
  }

  /*
  |--------------------------------------------------------------------------
  | COMPOSANT PRINCIPAL
  |--------------------------------------------------------------------------
  |
  | Modale utilisée pour :
  | - créer un projet
  | - modifier un projet
  |
  */

  export function ProjectModal({
    isOpen,
    onClose,
    onSubmit,
    mode,
    initialData,
  }: ProjectModalProps) {

    /*
    |--------------------------------------------------------------------------
    | ÉTATS LOCAUX
    |--------------------------------------------------------------------------
    */

    /*
    |--------------------------------------------------------------------------
    | titre
    |--------------------------------------------------------------------------
    |
    | Contient le nom du projet.
    |
    */

    const [titre, setTitre] = useState('');

    /*
    |--------------------------------------------------------------------------
    | description
    |--------------------------------------------------------------------------
    |
    | Description du projet.
    |
    */

    const [description, setDescription] = useState('');

    /*
    |--------------------------------------------------------------------------
    | contributeurs
    |--------------------------------------------------------------------------
    |
    | Liste des contributeurs sélectionnés.
    |
    | ATTENTION :
    | Dans ton code actuel ce tableau contient les IDs utilisateurs.
    |
    | Ton backend attend des emails.
    |
    */

    const [contributeurs, setContributeurs] = useState<string[]>([]);

    /*
    |--------------------------------------------------------------------------
    | isSubmitting
    |--------------------------------------------------------------------------
    |
    | Empêche les doubles clics pendant l'envoi.
    |
    */

    const [isSubmitting, setIsSubmitting] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | search
    |--------------------------------------------------------------------------
    |
    | Valeur saisie dans le champ de recherche utilisateur.
    |
    */

    const [search, setSearch] = useState('');

    /*
    |--------------------------------------------------------------------------
    | users
    |--------------------------------------------------------------------------
    |
    | Résultats renvoyés par l'API.
    |
    | Exemple :
    |
    | [
    |   {
    |     id: "...",
    |     name: "Alice",
    |     email: "alice@test.com"
    |   }
    | ]
    |
    */

    const [users, setUsers] = useState<any[]>([]);

    /*
    |--------------------------------------------------------------------------
    | selectedUsers
    |--------------------------------------------------------------------------
    |
    | Utilisateurs déjà ajoutés au projet.
    |
    | Sert uniquement à l'affichage.
    |
    */

    const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

    /*
    |--------------------------------------------------------------------------
    | INITIALISATION DE LA MODALE
    |--------------------------------------------------------------------------
    |
    | Exécuté :
    | - à l'ouverture
    | - lorsque initialData change
    |
    | Si on modifie un projet :
    | → préremplit les champs.
    |
    | Si on crée un projet :
    | → remet tout à zéro.
    |
    */

    useEffect(() => {

      /*
      |--------------------------------------------------------------------------
      | MODE ÉDITION
      |--------------------------------------------------------------------------
      */

      if (initialData) {

        /*
        | Remplit le titre
        */

        setTitre((initialData as any).name || '');

        /*
        | Remplit la description
        */

        setDescription(initialData.description || '');

        /*
        | Récupère les membres existants
        */

        const members =
          (initialData as any).members || [];

        /*
        | Stocke les IDs utilisateurs
        |
        | ⚠ devrait probablement stocker les emails
        | puisque l'API les attend.
        */

        setContributeurs(
          members.map(
            (member: any) => member.user.id
          )
        );

        /*
        | Prépare les données affichées
        | dans les badges de contributeurs.
        */

        setSelectedUsers(
          members.map(
            (member: any) => ({
              id: member.user.id,
              name: member.user.name,
              email: member.user.email,
            })
          )
        );

      } else {

        /*
        |--------------------------------------------------------------------------
        | MODE CRÉATION
        |--------------------------------------------------------------------------
        |
        | Réinitialise complètement la modale.
        |
        */

        setTitre('');
        setDescription('');
        setContributeurs([]);
        setSelectedUsers([]);
        setSearch('');
        setUsers([]);
      }

    }, [initialData, isOpen]);

  /*
  |--------------------------------------------------------------------------
  | RECHERCHE D'UTILISATEURS
  |--------------------------------------------------------------------------
  |
  | Cette logique permet de rechercher des utilisateurs
  | pendant que l'utilisateur tape dans le champ.
  |
  | Pour éviter d'appeler l'API à chaque frappe,
  | on utilise un délai (debounce) de 300ms.
  |
  */

  useEffect(() => {

    /*
    |--------------------------------------------------------------------------
    | Fonction exécutée après le délai
    |--------------------------------------------------------------------------
    */

    const searchUsers = async () => {

      /*
      |--------------------------------------------------------------------------
      | Sécurité
      |--------------------------------------------------------------------------
      |
      | On ne lance pas de recherche tant que
      | l'utilisateur n'a pas tapé au moins 2 caractères.
      |
      */

      if (search.length < 2) {
        setUsers([]);
        return;
      }

      try {

        /*
        |--------------------------------------------------------------------------
        | Appel API
        |--------------------------------------------------------------------------
        |
        | Recherche par nom ou email.
        |
        */

        const response: any =
          await usersApi.search(search);

        /*
        |--------------------------------------------------------------------------
        | Stockage des résultats
        |--------------------------------------------------------------------------
        */

        setUsers(
          response.data.users || []
        );

      } catch (error) {

        /*
        |--------------------------------------------------------------------------
        | Gestion d'erreur
        |--------------------------------------------------------------------------
        */

        console.error(error);

      }
    };

    /*
    |--------------------------------------------------------------------------
    | Debounce
    |--------------------------------------------------------------------------
    |
    | Attend 300ms après la dernière frappe.
    |
    */

    const timeout =
      setTimeout(searchUsers, 300);

    /*
    |--------------------------------------------------------------------------
    | Nettoyage
    |--------------------------------------------------------------------------
    |
    | Si l'utilisateur continue à taper,
    | on annule l'ancien timer.
    |
    */

    return () =>
      clearTimeout(timeout);

  }, [search]);

  /*
  |--------------------------------------------------------------------------
  | SOUMISSION DU FORMULAIRE
  |--------------------------------------------------------------------------
  |
  | Appelé lorsqu'on clique sur :
  |
  | - Ajouter un projet
  | - Enregistrer
  |
  */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    /*
    |--------------------------------------------------------------------------
    | Empêche le rechargement de la page
    |--------------------------------------------------------------------------
    */

    e.preventDefault();

    /*
    |--------------------------------------------------------------------------
    | Validation minimale
    |--------------------------------------------------------------------------
    |
    | Un projet doit avoir un titre.
    |
    */

    if (!(titre || '').trim()) {
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | Active l'état de chargement
    |--------------------------------------------------------------------------
    */

    setIsSubmitting(true);

    try {

      /*
      |--------------------------------------------------------------------------
      | Debug
      |--------------------------------------------------------------------------
      |
      | Affiche les données envoyées au backend.
      |
      */

      console.log(
        "PROJECT SUBMIT",
        JSON.stringify({
          name: titre,
          description,
          contributors: contributeurs,
        }, null, 2)
      );

      /*
      |--------------------------------------------------------------------------
      | Appel parent
      |--------------------------------------------------------------------------
      |
      | Le composant parent décide :
      |
      | - création
      | - modification
      |
      */

      await onSubmit({
        name: titre,
        description,
        contributors: contributeurs,
      });

      /*
      |--------------------------------------------------------------------------
      | Succès
      |--------------------------------------------------------------------------
      |
      | Fermeture automatique de la modale.
      |
      */

      onClose();

    } catch (error) {

      /*
      |--------------------------------------------------------------------------
      | Erreur backend
      |--------------------------------------------------------------------------
      */

      console.log(
        'Error submitting project:',
        error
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
  | RENDU CONDITIONNEL
  |--------------------------------------------------------------------------
  |
  | Si la modale est fermée :
  | → ne rien afficher.
  |
  */

  if (!isOpen) return null;

/*
|--------------------------------------------------------------------------
| RENDU DE LA MODALE
|--------------------------------------------------------------------------
|
| Cette partie n'est affichée que lorsque :
|
| isOpen === true
|
| Sinon :
|
| return null
|
*/

/*
|--------------------------------------------------------------------------
| OVERLAY (fond sombre)
|--------------------------------------------------------------------------
|
| fixed inset-0
| → prend toute la fenêtre.
|
| z-50
| → passe au-dessus du reste de l'application.
|
| flex items-center justify-center
| → centre la fenêtre modale.
|
*/

return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">

    {/* --------------------------------------------------------------
        FOND SOMBRE
        --------------------------------------------------------------

        Zone cliquable permettant de fermer la modale.

        Lorsqu'on clique à l'extérieur :
        → onClose()

    ---------------------------------------------------------------- */}

    <div
      className="absolute inset-0 bg-black/50"
      onClick={onClose}
    />

    {/* --------------------------------------------------------------
        CONTENEUR PRINCIPAL DE LA MODALE
        --------------------------------------------------------------

        bg-card
        → couleur du thème

        rounded-xl
        → coins arrondis

        shadow-xl
        → ombre importante

        max-w-md
        → largeur maximum

    ---------------------------------------------------------------- */}

    <div className="relative bg-card rounded-xl shadow-xl w-full max-w-md mx-4 p-6">

      {/* ------------------------------------------------------------
          BOUTON FERMER
          ------------------------------------------------------------

          Croix située en haut à droite.

          Action :
          → onClose()

      ------------------------------------------------------------ */}

      <button
        onClick={onClose}
        className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
      >

        {/* Icône SVG de fermeture */}

        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M5 5L15 15M15 5L5 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

      </button>

      {/* ------------------------------------------------------------
          TITRE DE LA MODALE
          ------------------------------------------------------------

          Affichage dynamique :

          create → Créer un projet
          edit   → Modifier un projet

      ------------------------------------------------------------ */}

      <h2 className="text-lg font-semibold text-foreground mb-6">
        {mode === 'create'
          ? 'Créer un projet'
          : 'Modifier un projet'}
      </h2>

      {/* ------------------------------------------------------------
          FORMULAIRE PRINCIPAL
          ------------------------------------------------------------

          handleSubmit sera appelé lors du clic
          sur le bouton principal.

      ------------------------------------------------------------ */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* ==========================================================
            CHAMP TITRE
           ========================================================== */}

        <div>

          <label
            htmlFor="titre"
            className="block text-xs text-muted-foreground mb-2"
          >
            Titre*
          </label>

          <input
            id="titre"
            type="text"
            value={titre}
            onChange={(e) =>
              setTitre(e.target.value)
            }
            required
            className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
          />

        </div>

        {/* ==========================================================
            CHAMP DESCRIPTION
           ========================================================== */}

        <div>

          <label
            htmlFor="description"
            className="block text-xs text-muted-foreground mb-2"
          >
            Description*
          </label>

          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            required
            className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
          />

        </div>

        {/* ==========================================================
            SECTION CONTRIBUTEURS
           ========================================================== */}

        <div>

          <label
            htmlFor="contributeurs"
            className="block text-xs text-muted-foreground mb-2"
          >
            Contributeurs
          </label>

          {/* --------------------------------------------------------
              BADGES DES UTILISATEURS SÉLECTIONNÉS
             -------------------------------------------------------- */}

          {contributeurs.length > 0 && (

            <div className="flex flex-wrap gap-2 mb-2">

              {contributeurs.map((id) => {

                /*
                ------------------------------------------------------
                Recherche de l'utilisateur correspondant
                ------------------------------------------------------
                */

                const user = selectedUsers.find(
                  (u) => u.email === id
                );

                return (

                  <span
                    key={id}
                    className="
                      px-2 py-1
                      bg-muted
                      rounded-full
                      text-xs
                      flex items-center gap-2
                    "
                  >

                    {/* Nom affiché */}

                    {user?.name}

                    {/* ------------------------------------------------
                        SUPPRESSION D'UN CONTRIBUTEUR
                       ------------------------------------------------ */}

                    <button
                      type="button"
                      onClick={() => {

                        /*
                        Retire l'email du tableau.
                        */

                        setContributeurs(
                          contributeurs.filter(
                            (c) => c !== id
                          )
                        );

                        /*
                        ⚠ BUG ACTUEL

                        Tu compares :

                        u.id !== id

                        alors que :

                        id = email

                        Il faut écrire :

                        u.email !== id

                        */

                        setSelectedUsers(
                          selectedUsers.filter(
                            (u) => u.id !== id
                          )
                        );

                      }}
                    >
                      ✕
                    </button>

                  </span>

                );
              })}
            </div>
          )}

          {/* --------------------------------------------------------
              CHAMP DE RECHERCHE
             -------------------------------------------------------- */}

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Nom ou email"
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm"
          />

          {/* --------------------------------------------------------
              LISTE DES RÉSULTATS DE RECHERCHE
             -------------------------------------------------------- */}

          {users.length > 0 && (

            <div className="mt-2 border border-border rounded-lg overflow-hidden">

              {users.map((user) => (

                <button
                  key={user.id}
                  type="button"
                  onClick={() => {

                    /*
                    --------------------------------------------------
                    Vérifie que l'utilisateur n'est pas déjà présent.
                    --------------------------------------------------

                    ⚠ BUG ACTUEL

                    contributeurs contient maintenant des emails.

                    Donc :

                    contributeurs.includes(user.id)

                    est faux.

                    Il faut :

                    contributeurs.includes(user.email)

                    */

                    if (
                      !contributeurs.includes(
                        user.id
                      )
                    ) {

                      /*
                      ------------------------------------------------
                      Ajout du contributeur
                      ------------------------------------------------

                      Le backend attend une liste d'emails.
                      */

                      setContributeurs(prev => [
                        ...prev,
                        user.email
                      ]);

                      /*
                      Sauvegarde pour l'affichage.
                      */

                      setSelectedUsers(prev => [
                        ...prev,
                        {
                          id: user.id,
                          name: user.name,
                          email: user.email,
                        }
                      ]);
                    }

                    /*
                    Réinitialise la recherche.
                    */

                    setSearch('');
                    setUsers([]);

                  }}
                  className="w-full text-left px-3 py-2 hover:bg-muted text-sm"
                >

                  {user.name} ({user.email})

                </button>

              ))}
            </div>
          )}
        </div>

        {/* ==========================================================
            BOUTON DE VALIDATION
           ========================================================== */}

        <button
          type="submit"
          disabled={
            isSubmitting ||
            !(titre || '').trim()
          }
          className="w-full bg-muted text-foreground py-3 rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors disabled:opacity-50"
        >

          {isSubmitting
            ? mode === 'create'
              ? 'Création...'
              : 'Enregistrement...'
            : mode === 'create'
            ? 'Ajouter un projet'
            : 'Enregistrer'}

        </button>

      </form>
    </div>
  </div>
);
}