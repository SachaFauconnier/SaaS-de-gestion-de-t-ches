'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { projectsApi, tasksApi } from '@/lib/api';
import type { Project } from '@/types';
import { ProgressBar, Avatar, AvatarGroup } from '@/components/ui/custom-components';
import { ProjectModal } from '@/components/modals/ProjectModal';

// Project Card Component
function ProjectCard({
  project,
  onEdit,
}: {
  project: any;
  onEdit: () => void;
}) {
  const router = useRouter();

  console.log(
  "PROJECT CARD =",
  JSON.stringify(project, null, 2)
);

    const totalTasks =
      project.totalTasks || 0;

    const completedTasks =
      project.completedTasks || 0;

    const progress =
      project.progress || 0;

      const members =
        project.members ||
        project.contributors ||
        [];

  return (
    <div
      className="bg-card border border-border rounded-xl p-5 hover:border-border/80 transition-colors cursor-pointer"
      onClick={() => router.push(`/projects/${project.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-foreground">
          {project.title || project.name}
        </h3>

      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* Progression */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-muted-foreground">
            Progression
          </span>

          <span className="text-foreground">
            {progress}%
          </span>
        </div>

        <ProgressBar value={progress} />
      </div>

      {/* Tasks */}
      <p className="text-xs text-muted-foreground mb-4">
        {completedTasks}/{totalTasks} tâches terminées
      </p>

      {/* Team */}
      <div className="mt-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M1 10L1 9C1 7.89543 1.89543 7 3 7H5M8 3.5C8 4.60457 7.10457 5.5 6 5.5C4.89543 5.5 4 4.60457 4 3.5C4 2.39543 4.89543 1.5 6 1.5C7.10457 1.5 8 2.39543 8 3.5Z"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>

          <span>
            Équipe ({members.length+1})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar
              user={project.owner}
              size="sm"
            />

            <span className="px-3 py-1 rounded-full bg-[#FF7A00]/10 text-[#FF7A00] text-xs font-medium">
              Propriétaire
            </span>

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

export default function ProjectsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    useEffect(() => {
      loadProjects();
    }, []);

    useEffect(() => {
      if (searchParams.get('create') === 'true') {
        setShowCreateModal(true);
        router.replace('/projects');
      }
    }, [searchParams, router]);

    const loadProjects = async () => {
  try {

    const data: any =
      await projectsApi.getAll();

    console.log(
      "PROJECTS API =",
      data
    );

    if (data?.data?.projects) {

      const projectsWithProgress =
        await Promise.all(

          data.data.projects.map(
            async (project: any) => {

              try {

                const tasksResponse: any =
                  await tasksApi.getAll(
                    project.id
                  );

                const tasks =
                  tasksResponse?.data?.tasks || [];

                const totalTasks =
                  tasks.length;

                const completedTasks =
                  tasks.filter(
                    (task: any) =>
                      task.status === "DONE"
                  ).length;

                const progress =
                  totalTasks > 0
                    ? Math.round(
                        (
                          completedTasks /
                          totalTasks
                        ) * 100
                      )
                    : 0;

                return {
                  ...project,
                  totalTasks,
                  completedTasks,
                  progress,
                };

              } catch {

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

      setProjects(
        projectsWithProgress
      );

    } else {

      setProjects([]);
    }

  } catch (error) {

    console.log(
      "Error loading projects:",
      error
    );

    setProjects([]);

  } finally {

    setLoading(false);
  }
};

    const handleCreateProject = async (data: {
    name: string;
    description: string;
    contributors: string[];
  }) => {
    try {

      console.log(
        "CREATE PROJECT DATA =",
        JSON.stringify(data, null, 2)
      );
      await projectsApi.create(data);

      await loadProjects();

      setShowCreateModal(false);
    } catch (error) {
      console.log(
        "Error creating project:",
        error
      );
    }
  };

  const handleUpdateProject = async (data: {
      name: string;
      description: string;
      contributors: string[];
    }) => {
      if (!editingProject) return;

      try {

        console.log(
          "UPDATE PROJECT DATA =",
          JSON.stringify(data, null, 2)
        );

        await projectsApi.update(
          editingProject.id,
          data
        );

        await loadProjects();

        setEditingProject(null);

      } catch (error) {
        console.log(
          "Error updating project:",
          error
        );
      }
    };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Mes projets
            </h1>

            <p className="text-sm text-muted-foreground">
              Gerez vos projets
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            aria-label="Créer un nouveau projet"
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            + Creer un projet
          </button>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div
              className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7A00]"
              role="status"
              aria-label="Chargement des projets"
            />
          </div>
        ) : projects.length === 0 ? (
          <div
            className="text-center py-12 text-muted-foreground"
            role="status"
          >
            Aucun projet. Creez votre premier projet !
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            role="list"
            aria-label="Liste des projets"
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() =>
                  setEditingProject(project)
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      <ProjectModal
        isOpen={showCreateModal}
        onClose={() =>
          setShowCreateModal(false)
        }
        onSubmit={handleCreateProject}
        mode="create"
      />

      {/* Edit Project Modal */}
      {editingProject && (
        <ProjectModal
          isOpen={true}
          onClose={() =>
            setEditingProject(null)
          }
          onSubmit={handleUpdateProject}
          mode="edit"
          initialData={editingProject}
        />
      )}
    </AppLayout>
  );
}
