let tasks = [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const badge = document.getElementById("badge");

function render() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.className = "task";
        if (task.completed) div.classList.add("completed");

        div.innerHTML = `
            <div>
                <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
                <span>${task.text}</span>
            </div>
            <div class="actions">
                <button class="edit" onclick="editTask(${index})">Sửa</button>
                <button class="delete" onclick="deleteTask(${index})">Xóa</button>
            </div>
        `;

        taskList.appendChild(div);
    });

    updateFooter();
}

function updateFooter() {
    let completed = tasks.filter(t => t.completed).length;
    counter.innerText = `${completed} / ${tasks.length} công việc hoàn thành`;

    if (tasks.length > 0 && completed === tasks.length) {
        badge.style.display = "inline-block";
    } else {
        badge.style.display = "none";
    }
}

function addTask() {
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ text: text, completed: false });
    input.value = "";
    input.focus();
    render();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    render();
}

function deleteTask(index) {
    if (confirm("Bạn có chắc muốn xóa?")) {
        tasks.splice(index, 1);
        render();
    }
}

function editTask(index) {
    const newText = prompt("Sửa công việc:", tasks[index].text);
    if (newText === null) return;
    if (newText.trim() === "") return;

    tasks[index].text = newText.trim();
    render();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

render();