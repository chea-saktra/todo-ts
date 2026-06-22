import { loadTodo, saveTodos } from "./storage.js";
import { addTodo, deleteTodo, getFilteredTodos, toggleTodo } from "./todo.js";
import type { Todo, FilterType } from "./types.js";
import { render } from "./ui.js";

const input = document.getElementById("todo-input") as HTMLInputElement;
const addButton = document.getElementById("add-task") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;
const filterButton = document.querySelectorAll("[data-filter]");

let todos: Todo[] = loadTodo();
let currentFilter: FilterType = "all";
function update() {
  saveTodos(todos);
  render(getFilteredTodos(todos, currentFilter));
}

addButton.addEventListener("click", (e: Event) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    todos = addTodo(todos, text);
    input.value = "";
    update();
  } else {
    alert("Pleace Input Text...");
  }
});

filterButton.forEach((btn) =>
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-filter") as FilterType;

    currentFilter = value;
    filterButton.forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");

    update();
  }),
);

list.addEventListener("click", (e: Event) => {
  const target = e.target as HTMLElement;

  const actionEl = target.closest("[data-action]") as HTMLElement;
  const idEl = target.closest("li") as HTMLElement;

  if (!actionEl || !idEl) return;

  const action = actionEl?.dataset.action;
  const id = idEl?.dataset.id;

  if (!action || !id) return;

  switch (action) {
    case "delete":
      todos = deleteTodo(todos, id);
      break;
    case "toggle":
      todos = toggleTodo(todos, id);
      break;

    case "edit":
      const newText = prompt("Pleas Input Text: ");
      if (newText === null || newText.trim() === "") return;
      todos = todos.map((item) =>
        item.id === id ? { ...item, text: newText } : item,
      );
      break;
    default:
      break;
  }
  update();
});

update();
