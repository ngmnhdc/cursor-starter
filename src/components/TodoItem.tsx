"use client";

import { useState, useRef, useEffect } from "react";
import type { Todo } from "@/types/todo";

type Props = {
  todo: Todo;
  onToggleDone: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, onToggleDone, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function startEdit() {
    setEditValue(todo.title);
    setEditing(true);
  }

  function submitEdit() {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.title) {
      onUpdate(todo.id, trimmed);
    } else if (!trimmed) {
      onDelete(todo.id);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") submitEdit();
    if (e.key === "Escape") {
      setEditValue(todo.title);
      setEditing(false);
    }
  }

  return (
    <li
      className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 transition hover:border-[var(--accent)]/40"
      data-done={todo.done}
    >
      <button
        type="button"
        onClick={() => onToggleDone(todo.id)}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--surface)]"
        style={{
          borderColor: todo.done ? "var(--success)" : "var(--border)",
          backgroundColor: todo.done ? "var(--success)" : "transparent",
        }}
        aria-label={todo.done ? "Mark as not done" : "Mark as done"}
      >
        {todo.done && (
          <svg className="h-3.5 w-3.5 text-[var(--bg)]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={submitEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[var(--text)] focus:outline-none"
          aria-label="Edit todo"
        />
      ) : (
        <button
          type="button"
          onClick={startEdit}
          className={`min-w-0 flex-1 text-left transition focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-inset focus:ring-offset-0 rounded ${
            todo.done ? "text-[var(--muted)] line-through" : "text-[var(--text)]"
          }`}
        >
          {todo.title}
        </button>
      )}

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="rounded p-1.5 text-[var(--muted)] opacity-0 transition hover:bg-[var(--danger)]/20 hover:text-[var(--danger)] focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--danger)] group-hover:opacity-100"
        aria-label="Delete todo"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
}
