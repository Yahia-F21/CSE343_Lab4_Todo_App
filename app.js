const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const itemsLeft = document.querySelector("#items-left");
const clearCompletedButton = document.querySelector("#clear-completed");
const clearAllButton = document.querySelector("#clear-all");
const filterButtons = document.querySelectorAll(".filter");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  todos.push({
    id: Date.now() + Math.random(),
    text: cleanText,
    completed: false
  });

  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function editTodo(id, newText) {
  const cleanText = newText.trim();
  if (!cleanText) {
    deleteTodo(id);
    return;
  }

  todos = todos.map(todo =>
    todo.id === id ? { ...todo, text: cleanText } : todo
  );
  saveTodos();
  renderTodos();
}

function getVisibleTodos() {
  if (currentFilter === "active") {
    return todos.filter(todo => !todo.completed);
  }

  if (currentFilter === "completed") {
    return todos.filter(todo => todo.completed);
  }

  return todos;
}

function renderTodos() {
  list.replaceChildren();
  const visibleTodos = getVisibleTodos();

  if (visibleTodos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = todos.length === 0
      ? "No tasks yet. Add one above!"
      : "No tasks in this filter.";
    list.append(empty);
  }

  visibleTodos.forEach(todo => {
    const item = document.createElement("li");
    item.className = `todo-item${todo.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark ${todo.text} as completed`);
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;
    text.title = "Double-click to edit";
    text.addEventListener("dblclick", () => startEditing(item, todo));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  const remaining = todos.filter(todo => !todo.completed).length;
  itemsLeft.textContent = `${remaining} item${remaining === 1 ? "" : "s"} left`;

  filterButtons.forEach(button => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function startEditing(item, todo) {
  const existingInput = item.querySelector(".edit-input");
  if (existingInput) return;

  const editInput = document.createElement("input");
  editInput.className = "edit-input";
  editInput.value = todo.text;
  editInput.setAttribute("aria-label", "Edit task");

  const checkbox = item.querySelector('input[type="checkbox"]');
  const deleteButton = item.querySelector(".delete-button");
  const text = item.querySelector(".todo-text");
  text.replaceWith(editInput);
  checkbox.disabled = true;
  deleteButton.disabled = true;
  editInput.focus();
  editInput.select();

  function finishEditing(save) {
    if (save) editTodo(todo.id, editInput.value);
    else renderTodos();
  }

  editInput.addEventListener("keydown", event => {
    if (event.key === "Enter") finishEditing(true);
    if (event.key === "Escape") finishEditing(false);
  });

  editInput.addEventListener("blur", () => finishEditing(true), { once: true });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTodos();
  });
});

clearCompletedButton.addEventListener("click", () => {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
});

clearAllButton.addEventListener("click", () => {
  todos = [];
  saveTodos();
  renderTodos();
});

renderTodos();
