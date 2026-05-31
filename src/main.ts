const input = document.getElementById("todo-input") as HTMLInputElement;
const addButton = document.getElementById("add-task") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;
type Todo = {
  id: number;
  text: string;
  completed: boolean;
};
let todos: Todo[] = [];

function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    const deleteButton = document.createElement("button");
    const span = document.createElement("span");
    span.textContent = todo.text;
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      todos = todos.filter((todos) => todos.id !== todo.id);
      render();
    });  

    li.appendChild(span);
    li.appendChild(deleteButton);
    list.appendChild(li);
  });
}

addButton.addEventListener("click", (e: Event) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    const newTask: Todo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    todos.push(newTask);
    input.value = "";
    render();
  } else {
    alert("Pleace Input Text...");
  }
});
