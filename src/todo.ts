import type { Todo } from "./types.js";

function addTodo(todos: Todo[], text: string): Todo[] {
  return [...todos, { id: Date.now().toString(), text, completed: false }];
}

function deleteTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((item) => item.id !== id);
}

function toggle(todos: Todo[], id: string): Todo[] {
  return todos.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item,
  );
}

export { addTodo, deleteTodo, toggle };
