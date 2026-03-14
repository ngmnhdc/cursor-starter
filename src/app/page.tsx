"use client";

import { useState, useEffect, useCallback } from "react";
import type { Todo } from "@/types/todo";
import { TodoList } from "@/components/TodoList";
import { AddTodoForm } from "@/components/AddTodoForm";

const STORAGE_KEY = "todo-list-app";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Todo[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTodos(loadTodos());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveTodos(todos);
  }, [todos, hydrated]);

  const addTodo = useCallback((title: string) => {
    if (!title.trim()) return;
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        done: false,
        createdAt: Date.now(),
      },
    ]);
  }, []);

  const toggleDone = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const updateTodo = useCallback((id: string, title: string) => {
    if (!title.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: title.trim() } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  if (!hydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <p className="text-[var(--muted)]">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-4 py-10 sm:py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text)]">
          Todo List
        </h1>
        <p className="mt-1 text-[var(--muted)]">
          Add, edit, delete, and mark tasks as done.
        </p>
      </header>

      <AddTodoForm onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggleDone={toggleDone}
        onUpdate={updateTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}
