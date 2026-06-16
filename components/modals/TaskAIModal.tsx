'use client';

import { useState } from 'react';
import { tasksApi } from '@/lib/api';
import type { Task } from '@/types';

interface TaskAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTasksGenerated: (tasks: Task[]) => void;
  projectId: string;
}

interface GeneratedTask { 
  titre: string;
  description: string;
  selected: boolean;
}

export function TaskAIModal({ isOpen, onClose, onTasksGenerated, projectId }: TaskAIModalProps) {
  const [step, setStep] = useState<'input' | 'review'>('input');
  const [prompt, setPrompt] = useState('');
  const [generatedTasks, setGeneratedTasks] = useState<GeneratedTask[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);

    try {

      setGeneratedTasks([
        {
          titre: prompt,
          description: prompt,
          selected: true,
        }
      ]);

      setStep('review');

    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleTask = (index: number) => {
    setGeneratedTasks(tasks => 
      tasks.map((t, i) => i === index ? { ...t, selected: !t.selected } : t)
    );
  };

  const handleDeleteTask = (index: number) => {
    setGeneratedTasks(tasks => tasks.filter((_, i) => i !== index));
  };

  const handleEditTask = (index: number, field: 'titre' | 'description', value: string) => {
    setGeneratedTasks(tasks =>
      tasks.map((t, i) => i === index ? { ...t, [field]: value } : t)
    );
  };

  const handleAddTasks = async () => {
    const selectedTasks = generatedTasks.filter(t => t.selected);
    if (selectedTasks.length === 0) return;

    setIsAdding(true);
    try {
      const createdTasks: Task[] = [];
      for (const task of selectedTasks) {

        const created: any = await tasksApi.create(
          projectId,
          {
            title: task.titre,
            description: task.description,
            dueDate: new Date(
              Date.now() + 7 * 24 * 60 * 60 * 1000
            ).toISOString(),
            assigneeIds: [],
            status: "TODO",
          }
        );

        console.log("CREATED TASK =", created);

        createdTasks.push(
          created?.data?.task || created
        );
      }
      onTasksGenerated(createdTasks);
      handleClose();
    } catch (error) {
      console.log('Error adding tasks:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleClose = () => {
    setStep('input');
    setPrompt('');
    setGeneratedTasks([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={handleClose} />
      <div className="relative bg-card rounded-xl shadow-xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {step === 'input' ? (
          <>
            <div className="flex items-center gap-2 mb-6">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#FF7A00]">
                <path d="M10 1L12.5 6.5L18 7.5L14 11.5L15 17.5L10 14.5L5 17.5L6 11.5L2 7.5L7.5 6.5L10 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-lg font-semibold text-foreground">Creer une tache</h2>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Decrivez les taches que vous souhaitez ajouter..."
                className="flex-1 px-4 py-3 bg-muted border-0 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-10 h-10 bg-[#FF7A00] text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isGenerating ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M14 2L8 8M14 2L10 14L8 8M14 2L2 6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-6">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#FF7A00]">
                <path d="M10 1L12.5 6.5L18 7.5L14 11.5L15 17.5L10 14.5L5 17.5L6 11.5L2 7.5L7.5 6.5L10 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-lg font-semibold text-foreground">Vos taches...</h2>
            </div>

            <div className="space-y-3 mb-6">
              {generatedTasks.map((task, index) => (
                <div key={index} className="bg-muted/50 rounded-lg p-4">
                  <input
                    type="text"
                    value={task.titre}
                    onChange={(e) => handleEditTask(index, 'titre', e.target.value)}
                    className="w-full font-medium text-foreground bg-transparent border-0 focus:outline-none mb-1"
                  />
                  <input
                    type="text"
                    value={task.description}
                    onChange={(e) => handleEditTask(index, 'description', e.target.value)}
                    className="w-full text-sm text-muted-foreground bg-transparent border-0 focus:outline-none mb-3"
                  />
                  <div className="flex items-center gap-3 text-xs">
                    <button
                      onClick={() => handleDeleteTask(index)}
                      className="text-muted-foreground hover:text-destructive flex items-center gap-1"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 3H10M4 3V2C4 1.44772 4.44772 1 5 1H7C7.55228 1 8 1.44772 8 2V3M9 3V10C9 10.5523 8.55228 11 8 11H4C3.44772 11 3 10.5523 3 10V3H9Z" stroke="currentColor" strokeWidth="1"/>
                      </svg>
                      Supprimer
                    </button>
                    <button className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M8.5 1.5L10.5 3.5M1 11L1.5 8.5L9 1L11 3L3.5 10.5L1 11Z" stroke="currentColor" strokeWidth="1"/>
                      </svg>
                      Modifier
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleAddTasks}
              disabled={isAdding || generatedTasks.length === 0}
              className="w-full bg-foreground text-background py-3 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isAdding ? 'Ajout en cours...' : '+ Ajouter les taches'}
            </button>

            {/* Input for more tasks */}
            <div className="flex gap-2 mt-4">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Decrivez les taches que vous souhaitez ajouter..."
                className="flex-1 px-4 py-3 bg-muted border-0 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-10 h-10 bg-[#FF7A00] text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14 2L8 8M14 2L10 14L8 8M14 2L2 6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
