
// Get HTML elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const filters = document.querySelector(".filters");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let currentFilter = "all";

// Save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    todoList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";
        checkbox.setAttribute("aria-label", "Mark task as completed");

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "todo-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";

        actions.append(editButton, deleteButton);
        li.append(checkbox, span, actions);

        todoList.appendChild(li);
    });

    const remainingTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent =
        `${remainingTasks} tasks remaining`;
}

// CREATE: Add a new task
todoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    todoInput.value = "";
});

// READ, UPDATE and DELETE using event delegation
todoList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const li = button.closest(".todo-item");

    if (!li) {
        return;
    }

    const taskId = li.dataset.id;
    const action = button.dataset.action;

    if (action === "edit") {
        const task = tasks.find(item => item.id === taskId);

        if (!task) return;

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        if (updatedText.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = updatedText.trim();
    }

    if (action === "delete") {
        tasks = tasks.filter(item => item.id !== taskId);
    }

    saveTasks();
    renderTasks();
});

// UPDATE: Mark task as completed or active
todoList.addEventListener("change", function(event) {
    if (event.target.dataset.action !== "toggle") {
        return;
    }

    const li = event.target.closest(".todo-item");

    if (!li) return;

    const task = tasks.find(item => item.id === li.dataset.id);

    if (task) {
        task.completed = event.target.checked;
        saveTasks();
        renderTasks();
    }
});

// FILTER: All, Active, Completed
filters.addEventListener("click", function(event) {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
});

// Initial display
renderTasks();
