import type { FilterType, Todo } from "./types.js";

function addTodo(todos: Todo[], text: string): Todo[] {
  return [...todos, { id: Date.now().toString(), text, completed: false }];
}

function deleteTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((item) => item.id !== id);
}

function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item,
  );
}

function getFilteredTodos(todos: Todo[], currentFilter: FilterType) {
  switch (currentFilter) {
    case "active":
      return todos.filter((item) => !item.completed);
    case "completed":
      return todos.filter((item) => item.completed);
    default:
      return todos;
  }
}

export { addTodo, deleteTodo, toggleTodo, getFilteredTodos };
