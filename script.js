const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const taskCount = document.getElementById("task-count");
const themeBtn = document.getElementById("theme-btn");
const clearBtn = document.getElementById("clear-btn");
const markAllBtn = document.getElementById("mark-all-btn");
const body = document.body;

inputBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {
    if (inputBox.value.trim() === "") {
        alert("You must write something!");
        return;
    }

    const li = document.createElement("li");
    li.draggable = true;

    const icon = document.createElement("i");
    icon.className = "fa-regular fa-circle task-icon";
    li.appendChild(icon);

    const textNode = document.createTextNode(inputBox.value.trim());
    li.appendChild(textNode);

    const span = document.createElement("span");
    span.textContent = "×";
    li.appendChild(span);

    listContainer.appendChild(li);
    inputBox.value = "";
    updateTaskCount();
    saveTasks();
}

listContainer.addEventListener("click", function (e) {
    const taskItem = e.target.closest("li");
    if (!taskItem) return;

    if (e.target.tagName === "SPAN") {
        taskItem.remove();
        updateTaskCount();
        saveTasks();
        return;
    }

    if (e.target.tagName === "LI" || e.target.classList.contains("task-icon")) {
        taskItem.classList.toggle("checked");

        const icon = taskItem.querySelector(".task-icon");
        if (icon) {
            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");
            icon.classList.toggle("fa-circle");
            icon.classList.toggle("fa-circle-check");
        }

        updateTaskCount();
        saveTasks();
    }
}, false);

listContainer.addEventListener("dblclick", function (e) {
    const taskItem = e.target.closest("li");
    if (!taskItem) return;

    const currentText = taskItem.childNodes[1]?.textContent || "";
    const input = document.createElement("input");
    input.className = "edit-input";
    input.value = currentText;

    taskItem.innerHTML = "";
    taskItem.appendChild(document.createElement("i"));
    taskItem.querySelector("i").className = taskItem.classList.contains("checked")
        ? "fa-solid fa-circle-check task-icon"
        : "fa-regular fa-circle task-icon";
    taskItem.appendChild(input);

    const saveEdit = () => {
        const newValue = input.value.trim();
        if (newValue) {
            taskItem.innerHTML = "";
            const icon = document.createElement("i");
            icon.className = taskItem.classList.contains("checked")
                ? "fa-solid fa-circle-check task-icon"
                : "fa-regular fa-circle task-icon";
            taskItem.appendChild(icon);
            taskItem.appendChild(document.createTextNode(newValue));
            const span = document.createElement("span");
            span.textContent = "×";
            taskItem.appendChild(span);
            saveTasks();
        } else {
            taskItem.remove();
        }
        updateTaskCount();
    };

    input.addEventListener("blur", saveEdit);
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            input.blur();
        }
    });
    input.focus();
});

listContainer.addEventListener("dragstart", function (e) {
    const taskItem = e.target.closest("li");
    if (!taskItem) return;
    taskItem.classList.add("dragging");
    e.dataTransfer.setData("text/plain", "");
});

listContainer.addEventListener("dragover", function (e) {
    e.preventDefault();
    const taskItem = e.target.closest("li");
    if (!taskItem) return;
    document.querySelectorAll("#list-container li").forEach((item) => item.classList.remove("drag-over"));
    taskItem.classList.add("drag-over");
});

listContainer.addEventListener("drop", function (e) {
    e.preventDefault();
    const targetItem = e.target.closest("li");
    if (!targetItem) return;
    const draggingItem = listContainer.querySelector(".dragging");
    if (!draggingItem || draggingItem === targetItem) return;
    listContainer.insertBefore(draggingItem, targetItem);
    saveTasks();
    document.querySelectorAll("#list-container li").forEach((item) => item.classList.remove("drag-over"));
});

listContainer.addEventListener("dragend", function () {
    document.querySelectorAll("#list-container li").forEach((item) => item.classList.remove("dragging", "drag-over"));
});

clearBtn.addEventListener("click", function () {
    listContainer.innerHTML = "";
    updateTaskCount();
    saveTasks();
    renderEmptyState();
});

markAllBtn.addEventListener("click", function () {
    const tasks = listContainer.querySelectorAll("li");
    tasks.forEach((task) => {
        task.classList.add("checked");
        const icon = task.querySelector(".task-icon");
        if (icon) {
            icon.className = "fa-solid fa-circle-check task-icon";
        }
    });
    updateTaskCount();
    saveTasks();
});

themeBtn.addEventListener("click", function () {
    body.classList.toggle("dark-mode");
    const icon = themeBtn.querySelector("i");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
});

function saveTasks() {
    localStorage.setItem("tasks", listContainer.innerHTML);
}

function showTasks() {
    listContainer.innerHTML = localStorage.getItem("tasks") || "";
    listContainer.querySelectorAll("li").forEach((li) => {
        li.draggable = true;
    });
    updateTaskCount();
    renderEmptyState();
}

function updateTaskCount() {
    const totalTasks = listContainer.querySelectorAll("li").length;
    const completedTasks = listContainer.querySelectorAll("li.checked").length;
    taskCount.textContent = `${completedTasks}/${totalTasks} completed`;
    renderEmptyState();
}

function renderEmptyState() {
    const existing = document.querySelector(".empty-state");
    if (existing) {
        existing.remove();
    }

    if (listContainer.querySelectorAll("li").length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.innerHTML = '<i class="fa-solid fa-clipboard-list"></i><p>No tasks yet. Add your first one!</p>';
        listContainer.appendChild(empty);
    }
}

showTasks();