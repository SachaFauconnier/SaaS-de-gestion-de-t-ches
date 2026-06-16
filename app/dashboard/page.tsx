'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/AuthContext';
import { tasksApi } from '@/lib/api';
import type { Task } from '@/types';
import { authApi } from '@/lib/api';
import { 
  ViewToggle, 
  TaskListCard, 
  KanbanColumn,
  StatusBadge 
} from '@/components/ui/custom-components';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'liste' | 'kanban'>('liste');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response =
  await tasksApi.getMyTasks();

setTasks(
  response.data.tasks
);
    } catch (error) {
      console.log('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tasksByStatus = {
    a_faire: filteredTasks.filter(t => t.status === 'TODO'),
    en_cours: filteredTasks.filter(t => t.status === 'IN_PROGRESS'),
    terminee: filteredTasks.filter(t => t.status === 'DONE'),
  };

  const handleViewTask = (task: Task) => {
    router.push(`/projects/${task.projectId}?taskId=${task.id}`);
  };

  const handleCreateProject = () => {
    router.push('/projects?create=true');
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Tableau de bord</h1>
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

        {/* View Toggle */}
        <div className="mb-6">
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7A00]" 
              role="status"
              aria-label="Chargement en cours"/>
          </div>
        ) : view === 'liste' ? (
          /* List View */
          <div className="bg-card border border-border rounded-2xl p-9">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-medium text-foreground">Mes taches assignees</h2>
                <p className="text-sm text-muted-foreground">Par ordre de priorite</p>
              </div>
              <div className="relative">
                <svg 
                  aria-hidden="true"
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
                  aria-label="Rechercher une tâche"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 h-11 w-64 bg-background border border-border rounded text-sm"
                />
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground"
                role="status">
                Aucune tache assignee
              </div>
            ) : (
              <div className="space-y-5"
                role="list"
                aria-label="Liste des tâches assignées">
                {filteredTasks.map((task) => (
                  <TaskListCard 
                    key={task.id} 
                    task={task} 
                    onView={() => handleViewTask(task)} 
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Kanban View */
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
