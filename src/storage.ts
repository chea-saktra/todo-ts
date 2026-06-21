import type { Todo } from "./types.js";

const KEY = "todos";
export function loadTodo(): Todo[] {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}
export function saveTodos(todos: Todo[]) {
  localStorage.setItem(KEY, JSON.stringify(todos));
}
