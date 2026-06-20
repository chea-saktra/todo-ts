const input = document.getElementById("todo-input") as HTMLInputElement;
const addButton = document.getElementById("add-task") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;
const storage_key: string = "todos";
type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

let todos: Todo[] = loadTodos() || [];

function saveTodos(todos: Todo[]) {
  const serializedTodos: string = JSON.stringify(todos);
  return localStorage.setItem(storage_key, serializedTodos);
}
function loadTodos(): Todo[] {
  const localstring = localStorage.getItem(storage_key);
  return localstring ? (JSON.parse(localstring) as Todo[]) : [];
}
function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    const content = document.createElement("div");
    const checkBox = document.createElement("input");
    const span = document.createElement("span");
    const action = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    li.dataset.id = todo.id.toString();
    content.classList.add("content");
    checkBox.type = "checkbox";
    checkBox.dataset.action = "toggle";
    checkBox.checked = todo.completed;
    span.textContent = todo.text;
    span.classList.toggle("completed", todo.completed);
    action.classList.add("actions");
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";

    content.append(checkBox, span);
    action.append(editButton, deleteButton);
    li.append(content, action);
    list.appendChild(li);
  });
}

addButton.addEventListener("click", (e: Event) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    const newTask: Todo = {
      id: Date.now().toString(),
      text: text,
      completed: false,
    };
    todos.push(newTask);
    input.value = "";
    saveTodos(todos);
    render();
  } else {
    alert("Pleace Input Text...");
  }
});

list.addEventListener("click", (e: Event) => {
  const target = e.target as HTMLElement;

  const actionEl = target.closest("[data-action]") as HTMLElement;
  const idEl = target.closest("li") as HTMLElement;

  const action = actionEl?.dataset.action;
  const id = idEl?.dataset.id;

  if (!actionEl || !idEl) return;

  switch (action) {
    case "delete":
      todos = todos.filter((item) => item.id !== id);
      break;
    case "toggle":
      todos = todos.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      );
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
  saveTodos(todos);
  render();
});

render();
