"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { clsx } from "clsx";

type TaskStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  dueDate: Date | null;
}

const COLUMNS: { id: TaskStatus; label: string; color: string }[] = [
  { id: "TODO", label: "A Fazer", color: "bg-gray-100" },
  { id: "IN_PROGRESS", label: "Em Andamento", color: "bg-yellow-50" },
  { id: "IN_REVIEW", label: "Em Revisão", color: "bg-blue-50" },
  { id: "DONE", label: "Concluído", color: "bg-green-50" },
];

const PRIORITY_COLORS: Record<Priority, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: "Baixa",
  MEDIUM: "Média",
  HIGH: "Alta",
  URGENT: "Urgente",
};

export default function KanbanBoard({
  projectId,
  initialTasks,
}: {
  projectId: string;
  initialTasks: Task[];
}) {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [addingTo, setAddingTo] = useState<TaskStatus | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function addTask(status: TaskStatus) {
    if (!newTitle.trim()) return;
    setLoading(true);

    const res = await fetch(`/api/projects/${projectId}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, status }),
    });

    const task = await res.json();
    setTasks((prev) => [...prev, task]);
    setNewTitle("");
    setAddingTo(null);
    setLoading(false);
    router.refresh();
  }

  async function updateTaskStatus(taskId: string, newStatus: TaskStatus) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    await fetch(`/api/projects/${projectId}/tasks/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    router.refresh();
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);

        return (
          <div key={col.id} className={`flex-shrink-0 w-72 rounded-2xl ${col.color} p-4 flex flex-col gap-3`}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">{col.label}</h3>
              <span className="bg-white text-gray-500 text-xs font-medium px-2 py-0.5 rounded-full">
                {colTasks.length}
              </span>
            </div>

            <div className="flex flex-col gap-2 flex-1">
              {colTasks.map((task) => (
                <div key={task.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <p className="text-sm font-medium text-gray-900 mb-2">{task.title}</p>
                  {task.description && (
                    <p className="text-xs text-gray-400 mb-2 line-clamp-2">{task.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className={clsx("text-xs px-2 py-0.5 rounded-full font-medium", PRIORITY_COLORS[task.priority])}>
                      {PRIORITY_LABELS[task.priority]}
                    </span>
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                      className="text-xs text-gray-400 bg-transparent cursor-pointer"
                    >
                      {COLUMNS.map((c) => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {addingTo === col.id ? (
              <div className="bg-white rounded-xl p-3 border border-indigo-200 shadow-sm">
                <input
                  autoFocus
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addTask(col.id);
                    if (e.key === "Escape") setAddingTo(null);
                  }}
                  placeholder="Nome da tarefa..."
                  className="w-full text-sm focus:outline-none"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => addTask(col.id)}
                    disabled={loading}
                    className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                  >
                    Adicionar
                  </button>
                  <button
                    onClick={() => setAddingTo(null)}
                    className="text-xs text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setAddingTo(col.id)}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 px-2 py-1.5 rounded-xl hover:bg-white/60 transition-colors"
              >
                <Plus className="h-4 w-4" />
                Adicionar tarefa
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
