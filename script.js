
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

let editingIndex = -1;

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

    tasks.forEach(function(task, index) {
        const item = document.createElement("div");
        item.className = "task-item";

        const taskText = document.createElement("span");
        taskText.textContent = task;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editTask(index);
        });

        item.appendChild(taskText);
        item.appendChild(editButton);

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
}

function editTask(index) {
    editingIndex = index;
    taskInput.value = tasks[index];
    addButton.textContent = "Update Task";
    taskInput.focus();
}

function updateTask() {
    const updatedTask = taskInput.value.trim();

    if (updatedTask === "") {
        alert("Please enter a task!");
        return;
    }

    tasks[editingIndex] = updatedTask;

    saveTasks();
    displayTasks();

    taskInput.value = "";
    editingIndex = -1;
    addButton.textContent = "Add Task";
}

addButton.addEventListener("click", function() {
    if (editingIndex === -1) {
        addTask();
    } else {
        updateTask();
    }
});

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});

displayTasks();

