import { useEffect, useState, FormEvent } from 'react';
import { X, Plus, Trash2, Check } from 'lucide-react';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

const STORAGE_KEY = 'samantha_portfolio_todo_demo_v1';

const DEFAULT_TODOS: TodoItem[] = [
  {
    id: '1',
    text: 'Review LPMAS greenhouse lux threshold logs',
    completed: true,
  },
  {
    id: '2',
    text: 'Update SHA-FD Syre Highway fruit stand pins',
    completed: false,
  },
  {
    id: '3',
    text: 'Prepare BSIT 4th-year project documentation',
    completed: false,
  },
];

interface TodoDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TodoDemoModal({ isOpen, onClose }: TodoDemoModalProps) {
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_TODOS;
  });

  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage errors
    }
  }, [todos]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: `${Date.now()}`, text: trimmed, completed: false },
      ...prev,
    ]);
    setNewTask('');
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="todo-demo-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Interactive Project Demo · JavaScript &amp; LocalStorage
            </p>
            <h3
              id="todo-demo-title"
              className="mt-0.5 text-lg font-bold text-slate-900"
            >
              To - Do List
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close To-Do List demo"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <form onSubmit={handleAdd} className="flex gap-2">
            <label htmlFor="new-task-input" className="sr-only">
              Add a new task
            </label>
            <input
              id="new-task-input"
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add a deliverable or task..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Task
            </button>
          </form>

          {/* Filter controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['all', 'active', 'completed'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {activeCount} remaining
            </span>
          </div>

          {/* Task list */}
          <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
            {filteredTodos.length === 0 ? (
              <li className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-500">
                No tasks in this view.
              </li>
            ) : (
              filteredTodos.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() => toggleTodo(item.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        item.completed
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      {item.completed && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span
                      className={`truncate text-sm ${
                        item.completed
                          ? 'text-slate-400 line-through'
                          : 'font-medium text-slate-800'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteTodo(item.id)}
                    aria-label={`Delete task: ${item.text}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Footer actions */}
          <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => setTodos(DEFAULT_TODOS)}
              className="text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
            >
              Reset Sample Tasks
            </button>
            <button
              type="button"
              onClick={clearCompleted}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              Clear Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
