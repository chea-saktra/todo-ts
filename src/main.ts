import { loadTodo, saveTodos } from "./storage.js";
import { addTodo, deleteTodo, toggle } from "./todo.js";
import type { Todo } from "./types.js";
import { render } from "./ui.js";
const input = document.getElementById("todo-input") as HTMLInputElement;
const addButton = document.getElementById("add-task") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;

let todos: Todo[] = loadTodo();

function update() {
  saveTodos(todos);
  render(todos);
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
      todos = toggle(todos, id);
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
