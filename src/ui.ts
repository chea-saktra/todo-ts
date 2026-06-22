import type { Todo } from "./types.js";

const list = document.getElementById("todo-list") as HTMLUListElement;

export function render(todos: Todo[]) {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    const content = document.createElement("div");
    const checkbox = document.createElement("input");
    const span = document.createElement("span");
    const action = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    li.dataset.id = todo.id;
    content.classList.add("content");
    checkbox.type = "checkbox";
    checkbox.dataset.action = "toggle";
    checkbox.checked = todo.completed;
    span.textContent = todo.text;
    span.classList.toggle("completed", todo.completed);
    action.classList.add("actions");
    editButton.dataset.action = "edit";
    editButton.textContent = "Edit";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";

    content.append(checkbox, span);
    action.append(editButton, deleteButton);
    li.append(content, action);
    list.append(li);
  });
}
