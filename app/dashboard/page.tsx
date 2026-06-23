'use client';

/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

/*
| Hooks React.
|
| Utilisés pour :
| - gérer l'état local
| - exécuter des actions au chargement
|
*/

import { useState, useEffect } from 'react';

/*
| Navigation Next.js.
|
| Utilisée pour :
| - changer de page
| - lire les paramètres d'URL
|
*/

import { useRouter } from 'next/navigation';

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
| Contexte d'authentification.
|
| Fournit :
| - utilisateur connecté
|
*/

import { useAuth } from '@/contexts/AuthContext';

/*
| API des tâches.
|
| Permet :
| - récupérer les tâches assignées
|
*/

import { tasksApi } from '@/lib/api';

/*
| Type TypeScript.
|
| Représente une tâche.
|
*/

import type { Task } from '@/types';

/*
| Composants visuels personnalisés.
|
| Utilisés pour :
| - vue liste
| - vue Kanban
| - badges de statut
|
*/

import {
  ViewToggle,
  TaskListCard,
  KanbanColumn,
  StatusBadge
} from '@/components/ui/custom-components';

/*
|--------------------------------------------------------------------------
| PAGE TABLEAU DE BORD
|--------------------------------------------------------------------------
|
| Permet :
|
| - visualiser les tâches assignées
| - rechercher une tâche
| - basculer liste / Kanban
| - créer un projet
|
*/

export default function DashboardPage() {

  /*
  |--------------------------------------------------------------------------
  | NAVIGATION
  |--------------------------------------------------------------------------
  */

  const router = useRouter();

  /*
  |--------------------------------------------------------------------------
  | UTILISATEUR CONNECTÉ
  |--------------------------------------------------------------------------
  */

  const { user } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | DONNÉES PRINCIPALES
  |--------------------------------------------------------------------------
  */

  /*
  | Liste des tâches assignées.
  */

  const [tasks, setTasks] =
    useState<Task[]>([]);

  /*
  | État de chargement.
  */

  const [loading, setLoading] =
    useState(true);

  /*
  | Vue actuelle.
  |
  | Valeurs :
  | - liste
  | - kanban
  |
  */

  const [view, setView] =
    useState<'liste' | 'kanban'>(
      'liste'
    );

  /*
  | Recherche utilisateur.
  */

  const [searchQuery, setSearchQuery] =
    useState('');

  /*
  |--------------------------------------------------------------------------
  | CHARGEMENT INITIAL
  |--------------------------------------------------------------------------
  |
  | Chargement des tâches
  | au montage du composant.
  |
  */

  useEffect(() => {
    loadTasks();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | RÉCUPÉRATION DES TÂCHES
  |--------------------------------------------------------------------------
  |
  | Appel API :
  | GET /tasks/my
  |
  */

  const loadTasks = async () => {

    try {

      const response =
        await tasksApi.getMyTasks();

      setTasks(
        response.data.tasks
      );

    } catch (error) {

      console.log(
        'Error loading tasks:',
        error
      );

    } finally {

      setLoading(false);

    }
  };

  /*
  |--------------------------------------------------------------------------
  | FILTRE DE RECHERCHE
  |--------------------------------------------------------------------------
  |
  | Recherche sur :
  | - titre
  | - description
  |
  */

  const filteredTasks =
    tasks.filter(task =>

      task.title
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        )

      ||

      task.description
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        )
    );

  /*
  |--------------------------------------------------------------------------
  | ORGANISATION KANBAN
  |--------------------------------------------------------------------------
  |
  | Répartition des tâches
  | selon leur statut.
  |
  */

  const tasksByStatus = {

    a_faire:
      filteredTasks.filter(
        t => t.status === 'TODO'
      ),

    en_cours:
      filteredTasks.filter(
        t => t.status === 'IN_PROGRESS'
      ),

    terminee:
      filteredTasks.filter(
        t => t.status === 'DONE'
      ),
  };

  /*
  |--------------------------------------------------------------------------
  | CONSULTATION D'UNE TÂCHE
  |--------------------------------------------------------------------------
  |
  | Redirection vers :
  |
  | /projects/:id
  |
  */

  const handleViewTask = (
    task: Task
  ) => {

    router.push(
      `/projects/${task.projectId}?taskId=${task.id}`
    );
  };

  /*
  |--------------------------------------------------------------------------
  | CRÉATION D'UN PROJET
  |--------------------------------------------------------------------------
  |
  | Ouvre la modale de création.
  |
  */

  const handleCreateProject = () => {

    router.push(
      '/projects?create=true'
    );
  };

  return (
    <AppLayout>

      <div className="max-w-6xl mx-auto">

        {/*
        |--------------------------------------------------------------------------
        | HEADER
        |--------------------------------------------------------------------------
        |
        | Affiche :
        | - le titre de la page
        | - le message de bienvenue
        | - le bouton de création de projet
        |
        */}

        <div className="flex items-start justify-between mb-6">

          <div>

            <h1 className="text-xl font-semibold text-foreground">
              Tableau de bord
            </h1>

            <p className="text-sm text-muted-foreground">
              Bonjour {user?.name || 'Alice'}, voici un apercu de vos projets et taches
            </p>

          </div>

          <button
            onClick={handleCreateProject}
            aria-label="Créer un nouveau projet"
            className="bg-black text-white px-6 py-3 rounded-md text-sm font-medium"
          >
            + Creer un projet
          </button>

        </div>

        {/*
        |--------------------------------------------------------------------------
        | CHANGEMENT DE VUE
        |--------------------------------------------------------------------------
        |
        | Permet de basculer entre :
        | - vue liste
        | - vue Kanban
        |
        */}

        <div className="mb-6">
          <ViewToggle
            view={view}
            onViewChange={setView}
          />
        </div>

        {loading ? (

          /*
          |--------------------------------------------------------------------------
          | CHARGEMENT DES DONNÉES
          |--------------------------------------------------------------------------
          */

          <div className="flex items-center justify-center py-12">

            <div
              className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7A00]"
              role="status"
              aria-label="Chargement en cours"
            />

          </div>

        ) : view === 'liste' ? (

          /*
          |--------------------------------------------------------------------------
          | VUE LISTE
          |--------------------------------------------------------------------------
          |
          | Affiche les tâches assignées
          | sous forme de cartes.
          |
          */

          <div className="bg-card border border-border rounded-2xl p-9">

            {/*
            |--------------------------------------------------------------------------
            | EN-TÊTE DE LA LISTE
            |--------------------------------------------------------------------------
            |
            | Affiche :
            | - le titre
            | - la barre de recherche
            |
            */}

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="font-medium text-foreground">
                  Mes taches assignees
                </h2>

                <p className="text-sm text-muted-foreground">
                  Par ordre de priorite
                </p>

              </div>

              {/*
              |--------------------------------------------------------------------------
              | RECHERCHE DE TÂCHES
              |--------------------------------------------------------------------------
              */}

              <div className="relative">

                <svg
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <circle
                    cx="7"
                    cy="7"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M11 11L14 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="text"
                  placeholder="Rechercher une tache"
                  aria-label="Rechercher une tâche"
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="pl-9 pr-4 h-11 w-64 bg-background border border-border rounded text-sm"
                />

              </div>

            </div>

            {filteredTasks.length === 0 ? (

              /*
              |--------------------------------------------------------------------------
              | AUCUNE TÂCHE
              |--------------------------------------------------------------------------
              */

              <div
                className="text-center py-12 text-muted-foreground"
                role="status"
              >
                Aucune tache assignee
              </div>

            ) : (

              /*
              |--------------------------------------------------------------------------
              | LISTE DES TÂCHES
              |--------------------------------------------------------------------------
              */

              <div
                className="space-y-5"
                role="list"
                aria-label="Liste des tâches assignées"
              >

                {filteredTasks.map((task) => (

                  <TaskListCard
                    key={task.id}
                    task={task}
                    onView={() =>
                      handleViewTask(task)
                    }
                  />

                ))}

              </div>

            )}

          </div>

        ) : (

          /*
          |--------------------------------------------------------------------------
          | VUE KANBAN
          |--------------------------------------------------------------------------
          |
          | Répartition des tâches
          | selon leur statut.
          |
          */

          <div className="flex gap-6 overflow-x-auto pb-4">

            <KanbanColumn
              title="A faire"
              count={tasksByStatus.a_faire.length}
              tasks={tasksByStatus.a_faire}
              onViewTask={handleViewTask}
            />

            <KanbanColumn
              title="En cours"
              count={tasksByStatus.en_cours.length}
              tasks={tasksByStatus.en_cours}
              onViewTask={handleViewTask}
            />

            <KanbanColumn
              title="Terminees"
              count={tasksByStatus.terminee.length}
              tasks={tasksByStatus.terminee}
              onViewTask={handleViewTask}
            />

          </div>

        )}

      </div>

    </AppLayout>
  );
}
