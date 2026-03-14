"use client";

import type { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

type Props = {
  todos: Todo[];
  onToggleDone: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, onToggleDone, onUpdate, onDelete }: Props) {
  if (todos.length === 0) {
    return (
      <p className="rounded-xl border border-[var(--border)] border-dashed bg-[var(--surface)]/50 py-12 text-center text-[var(--muted)]">
        No tasks yet. Add one above.
      </p>
    );
  }

  return (
    <ul className="space-y-2" role="list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleDone={onToggleDone}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
