'use client';

import { useState, useEffect } from 'react';
import { usersApi } from '@/lib/api';
import type { Project, User } from '@/types';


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

export function ProjectModal({
  isOpen,
  onClose,
  onSubmit,
  mode,
  initialData,
}: ProjectModalProps) {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [contributeurs, setContributeurs] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

  useEffect(() => {
    if (initialData) {
      setTitre((initialData as any).name || '');
      setDescription(initialData.description || '');

      const members =
        (initialData as any).members || [];

      setContributeurs(
        members.map(
          (member: any) => member.user.id
        )
      );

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
      setTitre('');
      setDescription('');
      setContributeurs([]);
      setSelectedUsers([]);
      setSearch('');
      setUsers([]);
    }
  }, [initialData, isOpen]);

  useEffect(() => {
    const searchUsers = async () => {

      if (search.length < 2) {
        setUsers([]);
        return;
      }

      try {

        const response: any =
          await usersApi.search(search);

        setUsers(
          response.data.users || []
        );

      } catch (error) {

        console.error(error);

      }
    };

    const timeout =
      setTimeout(searchUsers, 300);

    return () =>
      clearTimeout(timeout);

  }, [search]);


  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!(titre || '').trim()) {
      return;
    }

    setIsSubmitting(true);

    try {

      console.log(
        "PROJECT SUBMIT",
        JSON.stringify({
          name: titre,
          description,
          contributors: contributeurs,
        }, null, 2)
      );

      await onSubmit({
        name: titre,
        description,
        contributors: contributeurs,
      });

      onClose();
    } catch (error) {
      console.log(
        'Error submitting project:',
        error
      );
    } finally {
      setIsSubmitting(false);
    }
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div className="relative bg-card rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
        >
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

        <h2 className="text-lg font-semibold text-foreground mb-6">
          {mode === 'create'
            ? 'Créer un projet'
            : 'Modifier un projet'}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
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

          <div>
            <label
              htmlFor="contributeurs"
              className="block text-xs text-muted-foreground mb-2"
            >
              Contributeurs
            </label>



          {contributeurs.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {contributeurs.map((id) => {

                const user = selectedUsers.find(
                  (u) => u.id === id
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
                    {user?.name}

                    <button
                      type="button"
                      onClick={() => {

                        setContributeurs(
                          contributeurs.filter(
                            (c) => c !== id
                          )
                        );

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

<input
  type="text"
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  placeholder="Nom ou email"
  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm"
/>

          {users.length > 0 && (
            <div className="mt-2 border border-border rounded-lg overflow-hidden">
              {users.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => {

                    if (
                      !contributeurs.includes(
                        user.id
                      )
                    ) {

                      setContributeurs(prev => [
                        ...prev,
                        user.id
                      ]);

                      setSelectedUsers(prev => [
                        ...prev,
                        {
                          id: user.id,
                          name: user.name,
                          email: user.email,
                        }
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