// Project 02: Interactive To-Do List with LocalStorage

const STORAGE_KEY = "reshma-todo-tasks";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const total = document.getElementById("total");
const empty = document.getElementById("empty");
const clearCompletedButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-button");

let tasks = loadTasks();
let currentFilter = "all";

// Load saved tasks safely when the page starts.
function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    console.warn("Saved task data could not be read:", error);
    return [];
  }
}

// Save the current task array in the browser.
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Tasks could not be saved in this browser:", error);
  }
}

// Create and display the task list from the tasks array.
function renderTasks() {
  list.replaceChildren();

  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task-item completed" : "task-item";
    item.dataset.id = String(task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as complete`);
    checkbox.dataset.action = "toggle";

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

    item.append(checkbox, taskText, deleteButton);
    list.append(item);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  total.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  empty.classList.toggle("hidden", visibleTasks.length > 0);
  empty.textContent = tasks.length === 0
    ? "No tasks here yet. Add your first task above!"
    : "No tasks match this filter.";
}

// Add a task when the form is submitted (button click or Enter key).
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = input.value.trim();
  if (taskText === "") {
    input.focus();
    return;
  }

  tasks.push({
    id: (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random()}`,
    text: taskText,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
  input.focus();
});

// One list listener handles both completion and deletion.
list.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;

  const taskItem = actionElement.closest(".task-item");
  if (!taskItem) return;

  const taskId = taskItem.dataset.id;
  const action = actionElement.dataset.action;

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      String(task.id) === taskId ? { ...task, done: !task.done } : task
    );
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => String(task.id) !== taskId);
  }

  saveTasks();
  renderTasks();
});

// Switch between All, Active and Done tasks.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    renderTasks();
  });
});

// Remove all completed tasks.
clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  renderTasks();
});

// Initial display.
renderTasks();
