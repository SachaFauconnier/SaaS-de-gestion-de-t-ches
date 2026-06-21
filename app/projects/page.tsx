'use client';

/*
|--------------------------------------------------------------------------
| HOOKS REACT
|--------------------------------------------------------------------------
*/

  import { useState, useEffect } from 'react';

  /*
  |--------------------------------------------------------------------------
  | NEXT.JS NAVIGATION
  |--------------------------------------------------------------------------
  |
  | useRouter :
  | permet de naviguer vers une autre page.
  |
  | useSearchParams :
  | permet de lire les paramètres URL.
  |
  */

  import {
    useRouter,
    useSearchParams
  } from 'next/navigation';

  /*
  |--------------------------------------------------------------------------
  | LAYOUT PRINCIPAL
  |--------------------------------------------------------------------------
  |
  | Affiche :
  | - Header
  | - Footer
  | - contenu principal
  |
  */

  import { AppLayout }
  from '@/components/layout/AppLayout';

  /*
  |--------------------------------------------------------------------------
  | API BACKEND
  |--------------------------------------------------------------------------
  |
  | projectsApi :
  | CRUD des projets.
  |
  | tasksApi :
  | récupération des tâches.
  |
  */

  import {
    projectsApi,
    tasksApi
  } from '@/lib/api';

  /*
  |--------------------------------------------------------------------------
  | TYPESCRIPT
  |--------------------------------------------------------------------------
  */

  import type { Project }
  from '@/types';

  /*
  |--------------------------------------------------------------------------
  | COMPOSANTS UI
  |--------------------------------------------------------------------------
  |
  | ProgressBar :
  | barre de progression.
  |
  | Avatar :
  | avatar utilisateur.
  |
  | AvatarGroup :
  | groupe d'avatars.
  |
  */

  import {
    ProgressBar,
    Avatar,
    AvatarGroup
  } from '@/components/ui/custom-components';

  /*
  |--------------------------------------------------------------------------
  | MODALE
  |--------------------------------------------------------------------------
  |
  | Utilisée pour :
  |
  | - créer un projet
  | - modifier un projet
  |
  */

  import {
    ProjectModal
  } from '@/components/modals/ProjectModal';

  /*
  |--------------------------------------------------------------------------
  | PROJECT CARD
  |--------------------------------------------------------------------------
  |
  | Carte affichée dans la grille.
  |
  | Affiche :
  |
  | - titre
  | - description
  | - progression
  | - équipe
  |
  */

  function ProjectCard({
    project,
    onEdit,
  }: {
    project: any;
    onEdit: () => void;
  }) {

    /*
    |--------------------------------------------------------------------------
    | ROUTER
    |--------------------------------------------------------------------------
    |
    | Utilisé pour ouvrir un projet.
    |
    */

    const router = useRouter();

    /*
    |--------------------------------------------------------------------------
    | DEBUG
    |--------------------------------------------------------------------------
    */

    console.log(
      "PROJECT CARD =",
      JSON.stringify(project, null, 2)
    );

    /*
    |--------------------------------------------------------------------------
    | CALCULS
    |--------------------------------------------------------------------------
    */

    const totalTasks =
      project.totalTasks || 0;

    const completedTasks =
      project.completedTasks || 0;

    const progress =
      project.progress || 0;

    /*
    |--------------------------------------------------------------------------
    | MEMBRES
    |--------------------------------------------------------------------------
    |
    | Compatibilité avec plusieurs formats API.
    |
    */

    const members =
      project.members ||
      project.contributors ||
      [];

    /*
  |--------------------------------------------------------------------------
  | CARTE D'UN PROJET
  |--------------------------------------------------------------------------
  |
  | Cette carte représente un projet dans la grille.
  |
  | Au clic :
  | → navigation vers la page détail du projet
  |
  | URL :
  | /projects/{id}
  |
  */

  return (

    <div
      className="
        bg-card
        border border-border
        rounded-xl
        p-5
        hover:border-border/80
        transition-colors
        cursor-pointer
      "

      /*
      ------------------------------------------------------------------
      Navigation vers le projet
      ------------------------------------------------------------------
      */

      onClick={() =>
        router.push(
          `/projects/${project.id}`
        )
      }
    >

      {/* ============================================================
          HEADER
        ============================================================

        Affiche le nom du projet.

        Compatibilité :
        - title
        - name

      ============================================================ */}

      <div className="flex items-start justify-between mb-3">

        <h3 className="font-medium text-foreground">

          {project.title || project.name}

        </h3>

      </div>

      {/* ============================================================
          DESCRIPTION
        ============================================================

        Affiche la description du projet.

        line-clamp-2 :
        limite l'affichage à 2 lignes.

      ============================================================ */}

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">

        {project.description}

      </p>

      {/* ============================================================
          PROGRESSION
        ============================================================

        Affiche :
        - le texte "Progression"
        - le pourcentage
        - la barre de progression

        Exemple :
        Progression 75%

      ============================================================ */}

      <div className="mb-4">

        {/* --------------------------------------------------------
            Ligne titre + %
          -------------------------------------------------------- */}

        <div className="flex items-center justify-between text-xs mb-1.5">

          <span className="text-muted-foreground">
            Progression
          </span>

          <span className="text-foreground">
            {progress}%
          </span>

        </div>

        {/* --------------------------------------------------------
            COMPOSANT UTILISÉ

            ProgressBar

            Props :
            value={progress}

            Exemple :
            value={75}

          -------------------------------------------------------- */}

        <ProgressBar value={progress} />

      </div>

      {/* ============================================================
          STATISTIQUES TÂCHES
        ============================================================

        Exemple :

        4/10 tâches terminées

      ============================================================ */}

      <p className="text-xs text-muted-foreground mb-4">

        {completedTasks}/{totalTasks}
        {' '}
        tâches terminées

      </p>

      {/* ============================================================
          ÉQUIPE
        ============================================================

        Affiche :
        - nombre de personnes
        - propriétaire
        - contributeurs

      ============================================================ */}

      <div className="mt-4">

        {/* --------------------------------------------------------
            TITRE ÉQUIPE
          -------------------------------------------------------- */}

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">

          {/* Icône SVG équipe */}

          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M1 10L1 9C1 7.89543 1.89543 7 3 7H5M8 3.5C8 4.60457 7.10457 5.5 6 5.5C4.89543 5.5 4 4.60457 4 3.5C4 2.39543 4.89543 1.5 6 1.5C7.10457 1.5 8 2.39543 8 3.5Z"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>

          <span>

            {/* ----------------------------------------------------
                Nombre de personnes

                members.length
                = contributeurs

                +1
                = propriétaire

                Exemple :

                2 membres + propriétaire
                = Équipe (3)

              ---------------------------------------------------- */}

            Équipe ({members.length + 1})

          </span>

        </div>

        {/* --------------------------------------------------------
            Contenu équipe
          -------------------------------------------------------- */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">

            {/* ====================================================
                COMPOSANT UTILISÉ

                Avatar

                Affiche le propriétaire

                Props :
                - user
                - size

              ==================================================== */}

            <Avatar
              user={project.owner}
              size="sm"
            />

            {/* ----------------------------------------------------
                Badge propriétaire
              ---------------------------------------------------- */}

            <span
              className="
                px-3 py-1
                rounded-full
                bg-[#FF7A00]/10
                text-[#FF7A00]
                text-xs
                font-medium
              "
            >
              Propriétaire
            </span>

            {/* ====================================================
                COMPOSANT UTILISÉ

                AvatarGroup

                Affiche les contributeurs.

                Props :

                users :
                liste des membres

                max :
                nombre maximum visible

                Exemple :

                5 membres

                max=2

                → 2 avatars affichés
                → +3

              ==================================================== */}

            {members.length > 0 && (

              <AvatarGroup
                users={members}
                max={2}
              />

            )}

          </div>

        </div>

      </div>

    </div>
  );
  }

  /*
  |--------------------------------------------------------------------------
  | PAGE PRINCIPALE DES PROJETS
  |--------------------------------------------------------------------------
  |
  | Cette page :
  |
  | - récupère les projets de l'utilisateur
  | - calcule leur progression
  | - affiche les cartes projets
  | - permet de créer un projet
  | - permet de modifier un projet
  |
  | Composants utilisés :
  |
  | - AppLayout
  | - ProjectCard
  | - ProjectModal
  |
  */

  export default function ProjectsPage() {

    /*
    |--------------------------------------------------------------------------
    | ROUTER NEXT.JS
    |--------------------------------------------------------------------------
    |
    | Permet :
    | - navigation
    | - modification d'URL
    |
    */

    const router = useRouter();

    /*
    |--------------------------------------------------------------------------
    | PARAMÈTRES URL
    |--------------------------------------------------------------------------
    |
    | Exemple :
    |
    | /projects?create=true
    |
    */

    const searchParams =
      useSearchParams();

    /*
    |--------------------------------------------------------------------------
    | LISTE DES PROJETS
    |--------------------------------------------------------------------------
    |
    | Contient les projets affichés dans la grille.
    |
    */

    const [projects, setProjects] =
      useState<Project[]>([]);

    /*
    |--------------------------------------------------------------------------
    | ÉTAT DE CHARGEMENT
    |--------------------------------------------------------------------------
    |
    | Utilisé pour afficher le spinner.
    |
    */

    const [loading, setLoading] =
      useState(true);

    /*
    |--------------------------------------------------------------------------
    | MODALE CRÉATION
    |--------------------------------------------------------------------------
    |
    | true  → ouverte
    | false → fermée
    |
    */

    const [
      showCreateModal,
      setShowCreateModal
    ] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | MODALE ÉDITION
    |--------------------------------------------------------------------------
    |
    | Contient le projet à modifier.
    |
    | null
    | → aucune édition
    |
    */

    const [
      editingProject,
      setEditingProject
    ] =
      useState<Project | null>(null);

    /*
    |--------------------------------------------------------------------------
    | CHARGEMENT INITIAL
    |--------------------------------------------------------------------------
    |
    | Exécuté une seule fois :
    |
    | → au montage du composant
    |
    */

    useEffect(() => {

      loadProjects();

    }, []);

    /*
    |--------------------------------------------------------------------------
    | OUVERTURE AUTOMATIQUE DE LA MODALE
    |--------------------------------------------------------------------------
    |
    | URL :
    |
    | /projects?create=true
    |
    | ouvre automatiquement la modale.
    |
    */

    useEffect(() => {

      if (
        searchParams.get('create')
        === 'true'
      ) {

        /*
        | Ouvre la modale
        */

        setShowCreateModal(true);

        /*
        | Nettoie l'URL
        */

        router.replace('/projects');
      }

    }, [searchParams, router]);

    /*
    |--------------------------------------------------------------------------
    | CHARGEMENT DES PROJETS
    |--------------------------------------------------------------------------
    |
    | Fonction principale de la page.
    |
    | Étapes :
    |
    | 1. Récupération des projets
    | 2. Récupération des tâches
    | 3. Calcul de progression
    | 4. Mise à jour du state
    |
    */

    const loadProjects = async () => {

      try {

        /*
        --------------------------------------------------------------
        API PROJETS
        --------------------------------------------------------------

        Exemple :

        GET /projects

        --------------------------------------------------------------
        */

        const data: any =
          await projectsApi.getAll();

        console.log(
          "PROJECTS API =",
          data
        );

        /*
        --------------------------------------------------------------
        Vérification des données
        --------------------------------------------------------------
        */

        if (data?.data?.projects) {

          /*
          ------------------------------------------------------------
          Enrichissement des projets
          ------------------------------------------------------------

          On ajoute :

          - totalTasks
          - completedTasks
          - progress

          ------------------------------------------------------------
          */

          const projectsWithProgress =
            await Promise.all(

              data.data.projects.map(
                async (project: any) => {

                  try {

                    /*
                    --------------------------------------------------
                    API TÂCHES
                    --------------------------------------------------

                    Récupère les tâches du projet.

                    --------------------------------------------------
                    */

                    const tasksResponse: any =
                      await tasksApi.getAll(
                        project.id
                      );

                    /*
                    --------------------------------------------------
                    Liste des tâches
                    --------------------------------------------------
                    */

                    const tasks =
                      tasksResponse?.data?.tasks || [];

                    /*
                    --------------------------------------------------
                    Nombre total
                    --------------------------------------------------
                    */

                    const totalTasks =
                      tasks.length;

                    /*
                    --------------------------------------------------
                    Nombre terminé
                    --------------------------------------------------
                    */

                    const completedTasks =
                      tasks.filter(
                        (task: any) =>
                          task.status === "DONE"
                      ).length;

                    /*
                    --------------------------------------------------
                    Calcul progression
                    --------------------------------------------------

                    Exemple :

                    7 tâches terminées
                    sur 10

                    = 70%

                    --------------------------------------------------
                    */

                    const progress =
                      totalTasks > 0
                        ? Math.round(
                            (
                              completedTasks /
                              totalTasks
                            ) * 100
                          )
                        : 0;

                    /*
                    --------------------------------------------------
                    Retour du projet enrichi
                    --------------------------------------------------
                    */

                    return {
                      ...project,
                      totalTasks,
                      completedTasks,
                      progress,
                    };

                  } catch {

                    /*
                    --------------------------------------------------
                    En cas d'erreur sur les tâches
                    --------------------------------------------------
                    */

                    return {
                      ...project,
                      totalTasks: 0,
                      completedTasks: 0,
                      progress: 0,
                    };
                  }
                }
              )
            );

          /*
          ------------------------------------------------------------
          Sauvegarde dans le state
          ------------------------------------------------------------
          */

          setProjects(
            projectsWithProgress
          );

        } else {

          /*
          ------------------------------------------------------------
          Aucun projet
          ------------------------------------------------------------
          */

          setProjects([]);
        }

      } catch (error) {

        /*
        --------------------------------------------------------------
        Erreur API
        --------------------------------------------------------------
        */

        console.log(
          "Error loading projects:",
          error
        );

        setProjects([]);

      } finally {

        /*
        --------------------------------------------------------------
        Fin du chargement
        --------------------------------------------------------------
        */

        setLoading(false);
      }
    };

    /*
    |--------------------------------------------------------------------------
    | CRÉATION D'UN PROJET
    |--------------------------------------------------------------------------
    |
    | Appelé depuis :
    |
    | <ProjectModal mode="create" />
    |
    */

    const handleCreateProject = async (
      data: {
        name: string;
        description: string;
        contributors: string[];
      }
    ) => {

      try {

        /*
        --------------------------------------------------------------
        Debug
        --------------------------------------------------------------
        */

        console.log(
          "CREATE PROJECT DATA =",
          JSON.stringify(data, null, 2)
        );

        /*
        --------------------------------------------------------------
        API CREATE
        --------------------------------------------------------------
        */

        await projectsApi.create(data);

        /*
        --------------------------------------------------------------
        Recharge la liste
        --------------------------------------------------------------
        */

        await loadProjects();

        /*
        --------------------------------------------------------------
        Ferme la modale
        --------------------------------------------------------------
        */

        setShowCreateModal(false);

      } catch (error) {

        /*
        --------------------------------------------------------------
        Gestion erreur
        --------------------------------------------------------------
        */

        console.log(
          "Error creating project:",
          error
        );
      }
    };

    /*
  |--------------------------------------------------------------------------
  | MODIFICATION D'UN PROJET
  |--------------------------------------------------------------------------
  |
  | Cette fonction est appelée lorsque l'utilisateur
  | valide le formulaire d'édition.
  |
  | Elle est transmise à :
  |
  | <ProjectModal mode="edit" />
  |
  | Étapes :
  |
  | 1. Vérifie qu'un projet est sélectionné
  | 2. Appelle l'API update
  | 3. Recharge les projets
  | 4. Ferme la modale
  |
  */

  const handleUpdateProject = async (
    data: {
      name: string;
      description: string;
      contributors: string[];
    }
  ) => {

    /*
    |--------------------------------------------------------------------------
    | SÉCURITÉ
    |--------------------------------------------------------------------------
    |
    | Si aucun projet n'est sélectionné,
    | on arrête immédiatement.
    |
    */

    if (!editingProject) return;

    try {

      /*
      |--------------------------------------------------------------------------
      | DEBUG
      |--------------------------------------------------------------------------
      |
      | Affiche les données envoyées.
      |
      */

      console.log(
        "UPDATE PROJECT DATA =",
        JSON.stringify(data, null, 2)
      );

      /*
      |--------------------------------------------------------------------------
      | API UPDATE
      |--------------------------------------------------------------------------
      |
      | Envoie les modifications au backend.
      |
      | Exemple :
      |
      | PATCH /projects/{id}
      |
      */

      await projectsApi.update(
        editingProject.id,
        data
      );

      /*
      |--------------------------------------------------------------------------
      | RECHARGEMENT
      |--------------------------------------------------------------------------
      |
      | Met à jour la liste affichée.
      |
      */

      await loadProjects();

      /*
      |--------------------------------------------------------------------------
      | FERMETURE MODALE
      |--------------------------------------------------------------------------
      */

      setEditingProject(null);

    } catch (error) {

      /*
      |--------------------------------------------------------------------------
      | GESTION ERREUR
      |--------------------------------------------------------------------------
      */

      console.log(
        "Error updating project:",
        error
      );
    }
  };

  /*
  |--------------------------------------------------------------------------
  | RENDU DE LA PAGE
  |--------------------------------------------------------------------------
  |
  | Structure générale :
  |
  | AppLayout
  | ├── Header
  | ├── Contenu projets
  | ├── ProjectModal (création)
  | └── ProjectModal (édition)
  |
  */

  return (

    /*
    |--------------------------------------------------------------------------
    | COMPOSANT UTILISÉ
    |--------------------------------------------------------------------------
    |
    | <AppLayout />
    |
    | Affiche automatiquement :
    |
    | - Header
    | - Footer
    |
    */

    <AppLayout>

      {/* ============================================================
          CONTENEUR PRINCIPAL
        ============================================================ */}

      <div className="max-w-6xl mx-auto">

        {/* ============================================================
            EN-TÊTE PAGE
          ============================================================ */}

        <div className="flex items-start justify-between mb-8">

          {/* --------------------------------------------------------
              TITRE
            -------------------------------------------------------- */}

          <div>

            <h1 className="text-xl font-semibold text-foreground">
              Mes projets
            </h1>

            <p className="text-sm text-muted-foreground">
              Gerez vos projets
            </p>

          </div>

          {/* --------------------------------------------------------
              BOUTON CRÉATION
            --------------------------------------------------------

            Ouvre la modale de création.

          -------------------------------------------------------- */}

          <button
            onClick={() =>
              setShowCreateModal(true)
            }
            aria-label="Créer un nouveau projet"
            className="
              flex items-center gap-2
              bg-foreground text-background
              px-4 py-2 rounded-lg
              text-sm font-medium
              hover:opacity-90
              transition-opacity
            "
          >
            + Creer un projet
          </button>

        </div>

        {/* ============================================================
            CONTENU PRINCIPAL
          ============================================================ */}

        {loading ? (

          /*
          ------------------------------------------------------------
          ÉTAT 1 : CHARGEMENT
          ------------------------------------------------------------

          Spinner affiché pendant les appels API.

          ------------------------------------------------------------
          */

          <div className="flex items-center justify-center py-12">

            <div
              className="
                animate-spin
                rounded-full
                h-8 w-8
                border-b-2
                border-[#FF7A00]
              "
              role="status"
              aria-label="Chargement des projets"
            />

          </div>

        ) : projects.length === 0 ? (

          /*
          ------------------------------------------------------------
          ÉTAT 2 : AUCUN PROJET
          ------------------------------------------------------------

          Affiché si la liste est vide.

          ------------------------------------------------------------
          */

          <div
            className="
              text-center
              py-12
              text-muted-foreground
            "
            role="status"
          >
            Aucun projet. Creez votre premier projet !
          </div>

        ) : (

          /*
          ------------------------------------------------------------
          ÉTAT 3 : LISTE DES PROJETS
          ------------------------------------------------------------

          Affichage en grille responsive.

          Mobile : 1 colonne
          Tablet : 2 colonnes
          Desktop : 3 colonnes

          ------------------------------------------------------------
          */

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-3
              gap-4
            "
            role="list"
            aria-label="Liste des projets"
          >

            {projects.map((project) => (

              /*
              --------------------------------------------------------
              COMPOSANT UTILISÉ

              <ProjectCard />

              Rôle :
              afficher un projet.

              --------------------------------------------------------
              */

              <ProjectCard
                key={project.id}
                project={project}

                /*
                ------------------------------------------------------
                Passe le projet à éditer
                ------------------------------------------------------
                */

                onEdit={() =>
                  setEditingProject(project)
                }
              />

            ))}

          </div>

        )}

      </div>

      {/* ============================================================
          MODALE DE CRÉATION
        ============================================================

        COMPOSANT UTILISÉ :

        <ProjectModal />

        Mode :
        create

      ============================================================ */}

      <ProjectModal

        /*
        Ouverte/Fermée
        */

        isOpen={showCreateModal}

        /*
        Fermeture
        */

        onClose={() =>
          setShowCreateModal(false)
        }

        /*
        Soumission
        */

        onSubmit={
          handleCreateProject
        }

        /*
        Mode création
        */

        mode="create"
      />

      {/* ============================================================
          MODALE D'ÉDITION
        ============================================================

        COMPOSANT UTILISÉ :

        <ProjectModal />

        Mode :
        edit

      ============================================================ */}

      {editingProject && (

        <ProjectModal

          /*
          Toujours ouverte
          */

          isOpen={true}

          /*
          Fermeture
          */

          onClose={() =>
            setEditingProject(null)
          }

          /*
          Sauvegarde modifications
          */

          onSubmit={
            handleUpdateProject
          }

          /*
          Mode édition
          */

          mode="edit"

          /*
          Données du projet
          */

          initialData={
            editingProject
          }
        />

      )}

    </AppLayout>
  );
}
