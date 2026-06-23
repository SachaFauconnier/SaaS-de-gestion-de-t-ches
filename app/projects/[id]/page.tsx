'use client';

/*
|--------------------------------------------------------------------------
| HOOKS REACT
|--------------------------------------------------------------------------
|
| useState :
| gestion des états.
|
| useEffect :
| chargement automatique.
|
*/

import { useState, useEffect } from 'react';

/*
|--------------------------------------------------------------------------
| ROUTER NEXT.JS
|--------------------------------------------------------------------------
|
| useParams :
| récupère l'id dans l'URL.
|
| useRouter :
| navigation.
|
| useSearchParams :
| lecture paramètres URL.
|
*/

import {
  useParams,
  useRouter,
  useSearchParams
} from 'next/navigation';

/*
|--------------------------------------------------------------------------
| LAYOUT PRINCIPAL
|--------------------------------------------------------------------------
*/

import { AppLayout }
from '@/components/layout/AppLayout';

/*
|--------------------------------------------------------------------------
| API BACKEND
|--------------------------------------------------------------------------
|
| projectsApi
| tasksApi
| commentsApi
|
*/

import {
  projectsApi,
  tasksApi,
  commentsApi
} from '@/lib/api';

/*
|--------------------------------------------------------------------------
| TYPES
|--------------------------------------------------------------------------
*/

import type {
  Project,
  Task,
  Comment
} from '@/types';

/*
|--------------------------------------------------------------------------
| COMPOSANTS UI
|--------------------------------------------------------------------------
|
| StatusBadge
| RoleBadge
| ViewToggle
| Avatar
|
*/

import {
  StatusBadge,
  RoleBadge,
  ViewToggle,
  Avatar
}
from '@/components/ui/custom-components';

/*
|--------------------------------------------------------------------------
| MODALES
|--------------------------------------------------------------------------
|
| ProjectModal
| TaskModal
| TaskAIModal
|
*/

import {
  TaskModal
}
from '@/components/modals/TaskModal';

import {
  TaskAIModal
}
from '@/components/modals/TaskAIModal';

import {
  ProjectModal
}
from '@/components/modals/ProjectModal';



/*
|--------------------------------------------------------------------------
| CARTE DÉTAIL D'UNE TÂCHE
|--------------------------------------------------------------------------
|
| Affiche :
|
| - titre
| - description
| - statut
| - échéance
| - assignés
| - commentaires
|
*/

function TaskDetailCard({
  projectId,
  project,
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: {
  projectId: string;
  project: Project;
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: any) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);


/*
|--------------------------------------------------------------------------
| CHARGEMENT COMMENTAIRES
|--------------------------------------------------------------------------
|
| API :
|
| GET
| /projects/{id}/tasks/{id}/comments
|
*/

  const loadComments = async () => {
    if (comments.length > 0) return;

    setLoadingComments(true);

    try {
      const response: any =
        await commentsApi.getByTask(
          projectId,
          task.id
        );

      setComments(
        response?.data?.comments || []
      );

    } finally {
      setLoadingComments(false);
    }
  };

  const handleToggleExpand = () => {
    if (!expanded) {
      loadComments();
    }

    setExpanded(!expanded);
  };
/*
|--------------------------------------------------------------------------
| AJOUT COMMENTAIRE
|--------------------------------------------------------------------------
|
| API :
|
| POST
| /comments
|
*/
  const handleSubmitComment = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!newComment.trim()) return;

    try {
      const response: any =
        await commentsApi.create(
          projectId,
          task.id,
          newComment
        );

      setComments(prev => [
        ...prev,
        response.data.comment
      ]);

      setNewComment('');

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="p-6">

        {/* Header */}
        <div className="flex items-start justify-between">

          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-foreground">
                {task.title}
              </h3>
              {/*
              |--------------------------------------------------------------------------
              | COMPOSANT UTILISÉ
              |--------------------------------------------------------------------------
              |
              | <StatusBadge />
              |
              | Affiche :
              |
              | TODO
              | IN_PROGRESS
              | DONE
              |
              */}
              <StatusBadge status={task.status} />
            </div>

            <p className="text-muted-foreground text-sm">
              {task.description}
            </p>
          </div>

          <div className="relative">

            <button
              onClick={() =>
                setShowMenu(!showMenu)
              }
              className="
                w-10 h-10
                rounded-xl
                border border-border
                flex items-center justify-center
                hover:bg-muted
                transition-colors
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="currentColor"
                className="text-muted-foreground"
              >
                <circle cx="4" cy="9" r="1.5" />
                <circle cx="9" cy="9" r="1.5" />
                <circle cx="14" cy="9" r="1.5" />
              </svg>
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 min-w-[140px]">
                <button
                  onClick={() => {
                    onEdit();
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-muted text-sm"
                >
                  ✏️ Modifier
                </button>

                <button
                  onClick={() => {
                    onDelete();
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-muted text-red-500 text-sm"
                >
                  🗑️ Supprimer
                </button>
              </div>
            )}

          </div>

        </div>

        {/* Date */}
        <div className="mt-6 mb-6">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">

            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <rect
                x="2"
                y="3"
                width="10"
                height="9"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M2 5.5H12"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            Échéance :
            {new Date(task.dueDate).toLocaleDateString(
              "fr-FR",
              {
                day: "numeric",
                month: "short",
              }
            )}
          </span>
        </div>

        {/* Assignees */}
      <div className="flex items-center gap-3 mb-5">

        <span className="text-sm text-muted-foreground">
          Assigné à :
        </span>

        <div className="flex flex-wrap gap-2">

          {task.assignees?.map((assignee) => {

            const initials =
              assignee.user.name
                ?.split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase() || "U";

            return (
              <div
                key={assignee.id}
                className="flex items-center gap-1"
              >
                {/* Initiales */}
                <span
                  className="
                    w-5 h-5
                    rounded-full
                    bg-[#D9DCE3]
                    flex items-center justify-center
                    text-[9px]
                    text-[#6B7280]
                    font-medium
                  "
                >
                  {initials}
                </span>

                {/* Nom */}
                <span
                  className="
                    px-3 py-1
                    rounded-full
                    bg-[#ECEEF3]
                    text-[#6B7280]
                    text-[10px]
                    font-medium
                  "
                >
                  {assignee.user.name}
                </span>
              </div>
            );
          })}

        </div>

      </div>

        {/* Separator */}
        <hr className="border-border mb-3" />

        {/* Comments Toggle */}
        <button
          onClick={handleToggleExpand}
          className="
            flex items-center
            justify-between
            w-full
            text-sm
            text-muted-foreground
            hover:text-foreground
          "
        >
          <span>
            Commentaires ({comments.length})
          </span>

          <svg
            className={`w-4 h-4 transition-transform ${
              expanded
                ? "rotate-180"
                : ""
            }`}
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

      </div>

      {expanded && (
        <div className="border-t border-border bg-muted/30 p-4">

          {loadingComments ? (
            <div className="text-center py-4">
              Chargement...
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              Aucun commentaire
            </div>
          ) : (
            <div className="space-y-4 mb-4">

              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex gap-3"
                >
                 { /*
                  |--------------------------------------------------------------------------
                  | COMPOSANT UTILISÉ
                  |--------------------------------------------------------------------------
                  |
                  | <Avatar />
                  |
                  | Affiche l'auteur
                  | du commentaire.
                  |
                  */}
                  <Avatar
                    user={comment.author}
                    size="sm"
                  />

                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      {comment.author.firstName}
                      {" "}
                      {comment.author.lastName}
                    </div>

                    <p className="text-sm text-muted-foreground bg-card p-3 rounded-lg mt-1">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          )}

          <form
            onSubmit={handleSubmitComment}
            className="flex gap-2"
          >
            <input
              value={newComment}
              onChange={(e) =>
                setNewComment(
                  e.target.value
                )
              }
              placeholder="Ajouter un commentaire..."
              className="
                flex-1
                px-3 py-2
                border border-border
                rounded-lg
                bg-card
              "
            />

            <button
              type="submit"
              className="
                px-4 py-2
                bg-[#FF7A00]
                text-white
                rounded-lg
              "
            >
              Envoyer
            </button>

          </form>

        </div>
      )}
    </div>
  );
}
/*
|--------------------------------------------------------------------------
| PAGE DÉTAIL PROJET
|--------------------------------------------------------------------------
|
| URL :
|
| /projects/[id]
|
*/

export default function ProjectDetailPage() {
  /*
  |--------------------------------------------------------------------------
  | PROGRESSION
  |--------------------------------------------------------------------------
  */
  const [progress, setProgress] = useState(0);
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = params.id as string;
  /*
  |--------------------------------------------------------------------------
  | PROJET
  |--------------------------------------------------------------------------
  */
  const [project, setProject] = useState<Project | null>(null);
  /*
  |--------------------------------------------------------------------------
  | TÂCHES
  |--------------------------------------------------------------------------
  */
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  /*
  |--------------------------------------------------------------------------
  | VUE
  |--------------------------------------------------------------------------
  |
  | liste
  | kanban
  |
  */
  const [view, setView] = useState<'liste' | 'kanban'>('liste');
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [showAITaskModal, setShowAITaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
/*
|--------------------------------------------------------------------------
| CHARGEMENT PROJET
|--------------------------------------------------------------------------
|
| Appelé au chargement
| de la page.
|
*/
  useEffect(() => {
    loadProjectData();
  }, [projectId]);

  /*
  |--------------------------------------------------------------------------
  | CHARGEMENT GLOBAL
  |--------------------------------------------------------------------------
  |
  | Récupère :
  |
  | - projet
  | - tâches
  |
  */
  const loadProjectData = async () => {
    try {
      console.log("LOAD PROJECT DATA");

      const [projectData, tasksData] = await Promise.all([
        projectsApi.getOne(projectId),
        tasksApi.getAll(projectId)
      ]);

      console.log("TASKS DATA =", JSON.stringify(tasksData, null, 2));

      setProject(projectData.data.project);
      setTasks((tasksData as any).data.tasks);

      const tasks = (tasksData as any).data.tasks;

      const completedTasks = tasks.filter(
        (task: any) => task.status === "DONE"
      ).length;

      /*
    |--------------------------------------------------------------------------
    | CALCUL PROGRESSION
    |--------------------------------------------------------------------------
    |
    | tâches terminées
    | /
    | tâches totales
    |
    */
      const progress =
        tasks.length > 0
          ? Math.round((completedTasks / tasks.length) * 100)
          : 0;

      setProgress(progress);

    } catch (error) {
      console.log("Error loading project:", error);
    } finally {
      setLoading(false);
    }
  };


  /*
  |--------------------------------------------------------------------------
  | CRÉATION TÂCHE
  |--------------------------------------------------------------------------
  |
  | Appelé depuis :
  |
  | <TaskModal mode="create" />
  |
  */
const handleCreateTask = async (data: {
  titre: string;
  description: string;
  echeance: string;
  assignes: string[];
  statut: string;
}) => {
  try {

    console.log("DATA ENVOYEE =", {
      title: data.titre,
      description: data.description,
      dueDate: data.echeance,
      assignees: data.assignes,
      status: data.statut,
    });

    console.log("DATA ENVOYEE =", {
      title: data.titre,
      description: data.description,
      dueDate: data.echeance,
      assigneeIds: data.assignes,
      status: data.statut,
    });
    const newTask = await tasksApi.create(
      projectId,
      {
        title: data.titre,
        description: data.description,
        dueDate: data.echeance,
        assigneeIds: data.assignes,
        status: data.statut,
      }
    );

console.log(
  "CREATE TASK RESPONSE =",
  JSON.stringify(newTask, null, 2)
);

    await loadProjectData();
    setShowCreateTaskModal(false);

  } catch (error) {
    console.log("Error creating task:", error);
  }
};


/*
|--------------------------------------------------------------------------
| MODIFICATION TÂCHE
|--------------------------------------------------------------------------
|
| Appelé depuis :
|
| <TaskModal mode="edit" />
|
*/

const handleUpdateTask = async (data: {
  titre: string;
  description: string;
  echeance: string;
  assignes: string[];
  statut: string;
}) => {

  if (!editingTask) return;

  try {

    console.log("UPDATE TASK =", {
      title: data.titre,
      description: data.description,
      dueDate: data.echeance,
      assigneeIds: data.assignes,
      status: data.statut,
    });

    await tasksApi.update(
      projectId,
      editingTask.id,
      {
        title: data.titre,
        description: data.description,
        dueDate: data.echeance,
        assigneeIds: data.assignes,
        status: data.statut,
      }
    );

    await loadProjectData();

    setEditingTask(null);

  } catch (error) {

    console.log(
      "Error updating task:",
      error
    );
  }
};

  const handleAITasksGenerated = (newTasks: Task[]) => {
    setTasks([...tasks, ...newTasks]);
    setShowAITaskModal(false);
  };

  /*
  |--------------------------------------------------------------------------
  | FILTRAGE
  |--------------------------------------------------------------------------
  |
  | Recherche texte
  | +
  | filtre statut
  |
  */

  const filteredTasks = tasks.filter((task: any) => {

    const matchesSearch =
      (task.title || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||

      (task.description || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7A00]" />
        </div>
      </AppLayout>
    );
  }

  if (!project) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Projet non trouve</p>
          <button
            onClick={() => router.push('/projects')}
            className="text-[#FF7A00] hover:underline"
          >
            Retour aux projets
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex items-start justify-between mb-8">

  <div className="flex items-start gap-4">

      <button
        onClick={() => router.push('/projects')}
        className="
          w-10 h-10
          rounded-lg
          border border-border
          flex items-center justify-center
        "
      >
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path
            d="M10 12L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-lg font-semibold">
            {project.title}
          </h1>

          <button
            onClick={() =>
              setShowEditProjectModal(true)
            }
            className="text-[#FF7A00] text-xs"
          >
            Modifier
          </button>
        </div>

        <p className="text-sm text-muted-foreground max-w-3xl">
          {project.description}
        </p>
      </div>

    </div>

    <div className="flex gap-2">

      <button
        onClick={() =>
          setShowCreateTaskModal(true)
        }
        className="
          bg-black
          text-white
          h-10
          px-5
          rounded
          text-sm
        "
      >
        Créer une tâche
      </button>

      <button
        onClick={() =>
          setShowAITaskModal(true)
        }
        className="
          bg-[#FF7A00]
          text-white
          h-10
          px-4
          rounded
          flex items-center gap-2
        "
      >
        ✦ IA
      </button>

    </div>

  </div>

    {/*
    |--------------------------------------------------------------------------
    | CONTRIBUTEURS
    |--------------------------------------------------------------------------
    */}
    <div
      className="
        bg-[#F3F4F6]
        rounded-xl
        px-6
        py-5
        mb-6
      "
    >
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <span className="text-base font-medium">
            Contributeurs
          </span>

          <span className="text-sm text-muted-foreground">
            {(project.members?.length || 0) + 1} personnes
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {project.owner && (
            <RoleBadge
              role="proprietaire"
              user={project.owner}
            />
          )}

          {project.members?.map((member: any) => (
            <RoleBadge
              key={member.id}
              role="contributeur"
              user={member.user}
            />
          ))}
        </div>

      </div>
    </div>

        {/* Tasks Section */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-medium text-foreground">Taches</h2>
              <p className="text-sm text-muted-foreground">Par ordre de priorite</p>
            </div>
            <div className="flex items-center gap-4">
              <ViewToggle view={view} onViewChange={setView} />
              
              {/* Filters */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-background border border-border rounded text-sm focus:outline-none"
              >
                <option value="all">Status</option>
                <option value="TODO">A faire</option>
                <option value="IN_PROGRESS">En cours</option>
                <option value="DONE">Terminée</option>
              </select>

              <div className="relative">
                <svg 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="none"
                >
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Rechercher une tache"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>

          {/* Task List */}
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              Aucune tache
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTasks.map((task) => (

                /*
                |--------------------------------------------------------------------------
                | CARTE TÂCHE
                |--------------------------------------------------------------------------
                */
              <TaskDetailCard
                key={task.id}
                projectId={projectId}
                 project={project}
                task={task}

                onEdit={() => {

                  console.log(
                    "EDIT TASK =",
                    JSON.stringify(task, null, 2)
                  );

                  setEditingTask(task);
                }}

                onDelete={async () => {

                    if (
                      !window.confirm(
                        "Supprimer cette tâche ?"
                      )
                    ) {
                      return;
                    }

                    await tasksApi.delete(
                      projectId,
                      task.id
                    );

                    await loadProjectData();
                  }}
                  onStatusChange={async (status) => {
                    await tasksApi.update(
                      projectId,
                      task.id,
                      { status }
                    );

                    setTasks(
                      tasks.map(t =>
                        t.id === task.id
                          ? { ...t, status }
                          : t
                      )
                    );
                  }}
                />
              ))}
            </div>
          )}
        </div>
      {/*
      |--------------------------------------------------------------------------
      | MODIFICATION PROJET
      |--------------------------------------------------------------------------
      */}
      <ProjectModal
        isOpen={showEditProjectModal}
        onClose={() => setShowEditProjectModal(false)}
        onSubmit={async (data: any) => {

          await projectsApi.update(
            projectId,
            data
          );

          await loadProjectData();

          setShowEditProjectModal(false);

        }}
        mode="edit"
        initialData={project}
      />

      {/*
      |--------------------------------------------------------------------------
      | CRÉATION TÂCHE
      |--------------------------------------------------------------------------
      */}
      <TaskModal
        isOpen={showCreateTaskModal}
        onClose={() => setShowCreateTaskModal(false)}
        onSubmit={handleCreateTask}
        mode="create"
        projectId={projectId}
      />

      {/*
      |--------------------------------------------------------------------------
      | MODIFICATION TÂCHE
      |--------------------------------------------------------------------------
      */}
      {editingTask && (
        <TaskModal
          isOpen={true}
          onClose={() => setEditingTask(null)}
          onSubmit={handleUpdateTask}
          mode="edit"
          initialData={editingTask}
          projectId={projectId}
        />
      )}

      {/*
      |--------------------------------------------------------------------------
      | GÉNÉRATION IA
      |--------------------------------------------------------------------------
      */}
      <TaskAIModal
        isOpen={showAITaskModal}
        onClose={() => setShowAITaskModal(false)}
        onTasksGenerated={handleAITasksGenerated}
        projectId={projectId}
      />
    </AppLayout>
  );
}


import { TEST_IMPORT } from '@/lib/api';

console.log(TEST_IMPORT);