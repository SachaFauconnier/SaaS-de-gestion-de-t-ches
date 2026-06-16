'use client';

import { cn } from '@/lib/utils';
import type { Task, User } from '@/types';

// Status Badge Component
export function StatusBadge({ status }: { status: string }) {

  const config: Record<string, {
    label: string;
    className: string;
  }> = {

    a_faire: {
      label: 'A faire',
      className: 'bg-[#FF7A00]/10 text-[#FF7A00] border-[#FF7A00]/20'
    },

    en_cours: {
      label: 'En cours',
      className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
    },

    terminee: {
      label: 'Terminée',
      className: 'bg-green-500/10 text-green-600 border-green-500/20'
    },

    TODO: {
      label: 'À faire',
      className: 'bg-[#FF7A00]/10 text-[#FF7A00] border-[#FF7A00]/20'
    },

    IN_PROGRESS: {
      label: 'En cours',
      className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
    },

    DONE: {
      label: 'Terminée',
      className: 'bg-green-500/10 text-green-600 border-green-500/20'
    }
  };

  const currentConfig =
    config[status] || {
      label: status,
      className: 'bg-gray-100 text-gray-700 border-gray-200'
    };

  return (
    <span
      className={cn(
        'px-2 py-0.5 text-xs font-medium rounded-lg border',
        currentConfig.className
      )}
    >
      {currentConfig.label}
    </span>
  );
}

// Avatar Component
  export function Avatar({
    user,
    size = 'md',
    variant = 'owner',
  }: {
    user: User;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'owner' | 'member';
  }) {
  console.log("AVATAR USER =", user);
  const initials = (() => {

  if (user.firstName || user.lastName) {
    return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
  }

  if ((user as any).name) {
    return (user as any).name
      .split(' ')
      .map((part: string) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  return 'U';

})();
  
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  return (
    <div 
      className={cn(
        'rounded-full flex items-center justify-center font-medium',
        variant === 'owner'
          ? 'bg-[#FF7A00] text-white'
          : 'bg-slate-200 border border-slate-300 text-slate-800',
        sizeClasses[size]
      )}
      title={
        (user as any).name ||
        `${user.firstName || ''} ${user.lastName || ''}`
      }
    >
      {initials}
    </div>
  );
}

// Avatar Group Component
export function AvatarGroup({
  users,
  max = 3,
}: {
  users: any[];
  max?: number;
}) {
  const displayUsers = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex items-center -space-x-2">
      {displayUsers.map((member) => (
        <div
          key={member.id}
          className="border-2 border-background rounded-full"
        >
          <Avatar
            user={member.user || member}
            size="sm"
            variant="member"
          />
        </div>
      ))}

      {remaining > 0 && (
        <div className="w-6 h-6 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-xs font-medium text-slate-800">
          +{remaining}
        </div>
      )}
    </div>
  );
}

// Role Badge Component
export function RoleBadge({
    role,
    user,
  }: {
    role: User['role'];
    user?: User;
  }) {

    if (!user) {
      return null;
    }

    const isOwner = role === 'proprietaire';

    const fullName =
      (user as any).name ||
      `${user.firstName || ''} ${user.lastName || ''}`.trim();

    const initials =
      fullName
        .split(' ')
        .filter(Boolean)
        .map((part: string) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'U';

    return (
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium",
            isOwner
              ? "bg-[#FFD8BC] text-[#FF7A00]"
              : "bg-[#DADDE3] text-[#4B5563]"
          )}
        >
          {initials}
        </span>

        <span
          className={cn(
            "px-3 py-1 rounded-full text-xs font-medium",
            isOwner
              ? "bg-[#FFE8D9] text-[#FF7A00]"
              : "bg-[#ECEEF3] text-[#4B5563]"
          )}
        >
          {isOwner ? "Propriétaire" : fullName}
        </span>
      </div>
    );
  }

// View Toggle Chips
export function ViewToggle({
    view,
    onViewChange,
  }: {
    view: "liste" | "kanban";
    onViewChange: (
      view: "liste" | "kanban"
    ) => void;
  }) {
    return (
      <div className="flex items-center gap-4">
        <button
          onClick={() => onViewChange("liste")}
          className={cn(
            "flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all",
            view === "liste"
              ? "rounded-[7px] text-[#D3590B] bg-[#FFE8D9]"
              : "rounded-[7px] text-[#D3590B] bg-white"
          )}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 6H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M9 12H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M9 18H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="3"
              y="5"
              width="2"
              height="2"
              rx="0.5"
              fill="currentColor"
            />
            <rect
              x="3"
              y="11"
              width="2"
              height="2"
              rx="0.5"
              fill="currentColor"
            />
            <rect
              x="3"
              y="17"
              width="2"
              height="2"
              rx="0.5"
              fill="currentColor"
            />
          </svg>
          Liste
        </button>

        <button
          onClick={() => onViewChange("kanban")}
          className={cn(
            "flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all",
            view === "kanban"
              ? "rounded-[7px] text-[#D3590B] bg-[#FFE8D9]"
              : "rounded-[7px] text-[#D3590B] bg-white"
          )}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
          >
            <rect
              x="3"
              y="5"
              width="18"
              height="16"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M3 9H21"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 3V7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M16 3V7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Kanban
        </button>
      </div>
    );
  }

// Task Card for List View
export function TaskListCard({
  task,
  onView,
}: {
  task: Task;
  onView: () => void;
}) {
  return (
    <div className="bg-card border border-border rounded-[7px] p-6">
      <div className="flex justify-between">
        
        {/* Partie gauche */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground">
            {task.title}
          </h3>

          <p className="mt-2 text-muted-foreground">
            {task.description}
          </p>

          <div className="flex items-center gap-6 mt-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 4C2 2.89543 2.89543 2 4 2H6L8 4H10C10.5523 4 11 4.44772 11 5V9C11 9.55228 10.5523 10 10 10H4C2.89543 10 2 9.10457 2 8V4Z"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              {task.project?.name || "Nom du projet"}
            </span>

            <span className="flex items-center gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 12 12"
                fill="none"
              >
                <rect
                  x="1.5"
                  y="2"
                  width="9"
                  height="8"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M1.5 5H10.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              {new Date(task.dueDate).toLocaleDateString(
                "fr-FR",
                {
                  day: "numeric",
                  month: "short",
                }
              )}
            </span>

            <span className="flex items-center gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M21 15C21 16.1046 20.1046 17 19 17H8L4 21V5C4 3.89543 4.89543 3 6 3H19C20.1046 3 21 3.89543 21 5V15Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {task.comments?.length || 0}
            </span>
          </div>
        </div>

        {/* Partie droite */}
        <div className="flex flex-col justify-between items-end min-h-[110px]">
          <StatusBadge status={task.status} />

          <button
            onClick={onView}
            className="bg-black text-white px-8 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Voir
          </button>
        </div>

      </div>
    </div>
  );
}

// Task Card for Kanban View
export function TaskKanbanCard({
  task,
  onView,
}: {
  task: Task;
  onView: () => void;
}) {
  return (
    <div className="bg-background border border-border rounded-lg p-5">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-sm text-foreground">
          {task.title}
        </h3>

        <StatusBadge status={task.status} />
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M2 4C2 2.89543 2.89543 2 4 2H6L8 4H10C10.5523 4 11 4.44772 11 5V9C11 9.55228 10.5523 10 10 10H4C2.89543 10 2 9.10457 2 8V4Z"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          {task.project?.name || "Nom du projet"}
        </span>

        <span className ="flex items-center gap-1">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <rect
              x="1.5"
              y="2"
              width="9"
              height="8"
              rx="1"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M1.5 5H10.5"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          {new Date(task.dueDate).toLocaleDateString(
            "fr-FR",
            {
              day: "numeric",
              month: "short",
            }
          )}
        </span>

        <span className="flex items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M21 15C21 16.1046 20.1046 17 19 17H8L4 21V5C4 3.89543 4.89543 3 6 3H19C20.1046 3 21 3.89543 21 5V15Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {task.comments?.length || 0}
        </span>
      </div>

      <button
        onClick={onView}
        className="bg-foreground text-background px-6 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Voir
      </button>
    </div>
  );
}

// Kanban Column
export function KanbanColumn({
  title,
  count,
  tasks,
  onViewTask,
}: {
  title: string;
  count: number;
  tasks: Task[];
  onViewTask: (task: Task) => void;
}) {
  return (
    <div className="flex-1 min-w-[280px] bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          {title}
        </h3>

        <span className="bg-muted text-muted-foreground text-sm px-2.5 py-0.5 rounded-full">
          {count}
        </span>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskKanbanCard
            key={task.id}
            task={task}
            onView={() => onViewTask(task)}
          />
        ))}
      </div>
    </div>
  );
}

// Progress Bar
export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('h-1.5 bg-muted rounded-full overflow-hidden', className)}>
      <div 
        className="h-full bg-[#FF7A00] rounded-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
