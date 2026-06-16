'use client';

import { useState, useEffect } from 'react';
import type { Task } from '@/types';
import { usersApi } from '@/lib/api';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    titre: string;
    description: string;
    echeance: string;
    assignes: string[];
    statut: string;
  }) => void;
  mode: 'create' | 'edit';
  initialData?: Task;
  projectId: string;
}

export function TaskModal({ isOpen, onClose, onSubmit, mode, initialData, projectId }: TaskModalProps) {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [echeance, setEcheance] = useState('');
  const [assignes, setAssignes] = useState<string[]>([]);
  const [statut, setStatut] = useState<'TODO' | 'IN_PROGRESS' | 'DONE'>('TODO');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

  useEffect(() => {
    if (initialData) {
      setTitre(initialData.title);
      setDescription(initialData.description);
      setEcheance(
        initialData.dueDate?.split('T')[0] || ''
      );

      setAssignes(
        initialData.assignees?.map(
          (a: any) => a.user.id
        ) || []
      );

      setSelectedUsers(
        initialData.assignees?.map(
          (a: any) => ({
            id: a.user.id,
            name: a.user.name,
            email: a.user.email,
          })
        ) || []
      );

      setStatut(initialData.status as any);
    } else {
        setTitre('');
        setDescription('');
        setEcheance('');
        setAssignes([]);
        setSelectedUsers([]);
        setStatut('TODO');
      }
  }, [initialData, isOpen]);

  useEffect(() => {
  const searchUsers = async () => {
    if (search.length < 2) {
      setUsers([]);
      return;
    }

    try {
      const response: any = await usersApi.search(search);

      setUsers(response.data.users || []);
    } catch (error) {
      console.error(error);
    }
  };

  const timeout = setTimeout(searchUsers, 300);

  return () => clearTimeout(timeout);
}, [search]);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  console.log("SUBMIT MODAL");

  if (!titre.trim()) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(echeance);

    if (dueDate < today) {
      alert("La date d'échéance ne peut pas être dans le passé");
      return;
    }

  setIsSubmitting(true);

  try {
    console.log("DATA =", {
      titre,
      description,
      echeance,
      assignes,
      statut,
    });

    await onSubmit({
      titre,
      description,
      echeance,
      assignes,
      statut,
    });

  } finally {
    setIsSubmitting(false);
  }
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card rounded-xl shadow-xl w-full max-w-md mx-4 p-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <h2 className="text-lg font-semibold text-foreground mb-6">
          {mode === 'create' ? 'Creer une tache' : 'Modifier'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="titre" className="block text-xs text-muted-foreground mb-2">
              Titre*
            </label>
            <input
              id="titre"
              type="text"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder={mode === 'edit' ? 'Authentification JWT' : ''}
              required
              className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-xs text-muted-foreground mb-2">
              Description*
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={mode === 'edit' ? "Implementer le systeme d'authentification avec tokens JWT" : ''}
              rows={3}
              className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
            />
          </div>

          <div>
            <label htmlFor="echeance" className="block text-xs text-muted-foreground mb-2">
              Echeance*
            </label>
            <div className="relative">
              <input
                id="echeance"
                type="date"
                value={echeance}
                onChange={(e) => setEcheance(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
                className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="assignes"
              className="block text-xs text-muted-foreground mb-2"
            >
              Collaborateur :
            </label>

            {assignes.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {assignes.map((id) => {
                  const user = selectedUsers.find(
                    u => u.id === id
                  );
                  return (
                    <span
                      key={id}
                      className="px-2 py-1 bg-muted rounded-full text-xs flex items-center gap-2"
                    >
                      {user?.name || id}

                  <button
                    type="button"
                    onClick={() => {
                      setAssignes(
                        assignes.filter(a => a !== id)
                      );

                      setSelectedUsers(
                        selectedUsers.filter(
                          u => u.id !== id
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

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nom ou email"
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground"
            />

          {users.length > 0 && (
            <div className="mt-2 border border-border rounded-lg overflow-hidden">
              {users.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => {

                    if (
                      !assignes.includes(user.id)
                    ) {
                      setAssignes(prev => [
                        ...prev,
                        user.id
                      ]);

                      setSelectedUsers(prev => [
                        ...prev,
                        user
                      ]);
                    }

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

          <div>
            <label className="block text-xs text-muted-foreground mb-3">
              Statut :
            </label>
            <div className="flex items-center gap-2">
             {(['TODO', 'IN_PROGRESS', 'DONE'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatut(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  statut === s
                    ? s === 'TODO'
                      ? 'bg-[#FF7A00]/10 text-[#FF7A00] border border-[#FF7A00]/20'
                      : s === 'IN_PROGRESS'
                      ? 'bg-yellow-500/10 text-yellow-600 border border-yellow-500/20'
                      : 'bg-green-500/10 text-green-600 border border-green-500/20'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {s === 'TODO'
                  ? 'A faire'
                  : s === 'IN_PROGRESS'
                  ? 'En cours'
                  : 'Terminée'}
              </button>
            ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !titre.trim()}
            className="w-full bg-muted text-foreground py-3 rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors disabled:opacity-50"
          >
            {isSubmitting 
              ? (mode === 'create' ? 'Creation...' : 'Enregistrement...') 
              : (mode === 'create' ? '+ Ajouter une tache' : 'Enregistrer')
            }
          </button>
        </form>
      </div>
    </div>
  );
}
