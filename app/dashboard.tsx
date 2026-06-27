"use client";

import { useEffect, useState } from "react";

type Status = {
  connected: boolean;
  version?: string;
  time?: string;
  error?: string;
};

type Todo = { id: number; title: string; done: boolean };

export default function Dashboard() {
  const [status, setStatus] = useState<Status | null>(null);
  const [visits, setVisits] = useState<number | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then(setStatus)
      .catch((err) => setStatus({ connected: false, error: String(err) }));

    fetch("/api/visits", { method: "POST" })
      .then((res) => res.json())
      .then((data) => setVisits(data.count));

    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.todos));
  }, []);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo.trim() }),
    });
    const data = await res.json();
    setTodos((prev) => [data.todo, ...prev]);
    setNewTodo("");
  }

  async function toggleTodo(todo: Todo) {
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !todo.done }),
    });
    const data = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? data.todo : t)));
  }

  async function deleteTodo(id: number) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-400">
          Database
        </h2>
        {status === null ? (
          <p className="text-zinc-500">Checking connection…</p>
        ) : status.connected ? (
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                Connected to Postgres
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {status.version}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                Not connected
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {status.error}
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-400">
          Visitor Counter
        </h2>
        <p className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {visits === null ? "…" : visits}
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          total page loads
        </p>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-400">
          Todos
        </h2>
        <form onSubmit={addTodo} className="mb-4 flex gap-2">
          <input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a todo"
            className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
          />
          <button
            type="submit"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Add
          </button>
        </form>
        <ul className="flex flex-col gap-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800"
            >
              <label className="flex flex-1 items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo)}
                />
                <span
                  className={
                    todo.done
                      ? "text-zinc-400 line-through"
                      : "text-zinc-900 dark:text-zinc-50"
                  }
                >
                  {todo.title}
                </span>
              </label>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-xs text-zinc-400 hover:text-red-500"
              >
                Delete
              </button>
            </li>
          ))}
          {todos.length === 0 && (
            <p className="text-sm text-zinc-400">No todos yet.</p>
          )}
        </ul>
      </section>
    </div>
  );
}
