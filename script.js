
<<<<<<< HEAD
// To-Do List Application
// Features will be developed in separate Git branches.

// LocalStorage will be used to store tasks.
let tasks = [];
=======
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks added yet.</p>';
        return;
    }

    tasks.forEach(function(task) {
        const item = document.createElement("div");
        item.className = "task-item";
        item.textContent = task;
        taskList.appendChild(item);
    });
}

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push(task);
    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
>>>>>>> feature/add-task
