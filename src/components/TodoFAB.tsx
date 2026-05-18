"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("todos");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

export default function TodoFAB() {
  const [open, setOpen] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loaded, setLoaded] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Load from localStorage
  useEffect(() => {
    setTodos(loadTodos());
    setLoaded(true);
  }, []);

  // Save on change
  useEffect(() => {
    if (loaded) saveTodos(todos);
  }, [todos, loaded]);

  // Animate panel open/close
  useEffect(() => {
    if (!panelRef.current) return;
    if (open) {
      gsap.fromTo(panelRef.current,
        { scale: 0.8, opacity: 0, transformOrigin: "bottom right" },
        { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.4)" }
      );
      // Focus input after animation
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  const toggleOpen = useCallback(() => {
    if (open) {
      // Close
      gsap.to(panelRef.current, {
        scale: 0.8, opacity: 0, duration: 0.2,
        onComplete: () => setOpen(false),
      });
    } else {
      setOpen(true);
    }
  }, [open]);

  const addTodo = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    const newTodo: Todo = { id: Date.now(), text, done: false };
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
    // Animate new item
    setTimeout(() => {
      const firstItem = listRef.current?.firstElementChild;
      if (firstItem) {
        gsap.fromTo(firstItem, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" });
      }
    }, 50);
  }, [input]);

  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) => prev.map((t) => {
      if (t.id !== id) return t;
      return { ...t, done: !t.done };
    }));
  }, []);

  const deleteTodo = useCallback((id: number, el: HTMLElement) => {
    // Animate out then remove
    gsap.to(el, {
      x: 60, opacity: 0, height: 0, marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0,
      duration: 0.3, ease: "power3.in",
      onComplete: () => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
      },
    });
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") addTodo();
  }, [addTodo]);

  const undoneCount = todos.filter((t) => !t.done).length;

  return (
    <>
      {/* FAB button */}
      <button
        ref={fabRef}
        onClick={toggleOpen}
        className="fixed bottom-20 right-4 sm:right-6 z-50 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center"
        style={{ boxShadow: "0 0 20px rgba(139,92,246,0.4)" }}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4l10 10M14 4L4 14" />
          </svg>
        ) : (
          <div className="relative">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 5h14M2 9h14M2 13h14" />
            </svg>
            {undoneCount > 0 && (
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                {undoneCount > 9 ? "9+" : undoneCount}
              </span>
            )}
          </div>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          className="fixed bottom-32 right-4 sm:right-6 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-border/40 bg-card/95 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
            <h3 className="text-sm font-semibold text-foreground">待办清单</h3>
            <span className="text-xs text-muted">{undoneCount} 项未完成</span>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border/20">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="添加待办..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted outline-none py-1"
            />
            <button
              onClick={addTodo}
              className="shrink-0 px-3 py-1 text-xs rounded-full bg-accent text-white font-medium hover:bg-accent-hover transition-colors"
            >
              添加
            </button>
          </div>

          {/* List */}
          <ul ref={listRef} className="max-h-64 overflow-y-auto px-3 py-2 space-y-1">
            {todos.length === 0 ? (
              <li className="text-center py-8">
                <p className="text-3xl mb-2">📝</p>
                <p className="text-xs text-muted">还没有待办事项</p>
              </li>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center gap-2 group py-1.5 px-1 rounded-lg hover:bg-muted-light/50 transition-colors"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                      todo.done
                        ? "bg-accent border-accent"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    {todo.done && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="2">
                        <path d="M2 5l2 2 4-4" />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`flex-1 text-sm truncate ${
                      todo.done
                        ? "text-muted/50 line-through"
                        : "text-foreground"
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={(e) => {
                      const el = (e.currentTarget.closest("li") as HTMLElement);
                      deleteTodo(todo.id, el);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 text-muted hover:text-red-400 transition-all"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3">
                      <path d="M3 3l6 6M9 3l-6 6" />
                    </svg>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </>
  );
}
