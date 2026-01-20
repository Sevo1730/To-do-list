const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const tabs = document.querySelectorAll(".tab");
const counter = document.getElementById("counter");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  saveAndRender();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});


function render() {
  taskList.innerHTML = "";

  const filtered = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <label>
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span>${task.text}</span>
      </label>
      <span class="delete">Delete</span>
    `;

    li.querySelector("input").onclick = () => {
      task.completed = !task.completed;
      saveAndRender();
    };

    li.querySelector(".delete").onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveAndRender();
    };

    taskList.appendChild(li);
  });

  updateCounter();
}


function updateCounter() {
  const completed = tasks.filter(t => t.completed).length;
  counter.textContent = `${completed} of ${tasks.length} tasks completed`;
}

tabs.forEach(tab => {
  tab.onclick = () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    filter = tab.dataset.filter;
    render();
  };
});

clearCompleted.onclick = () => {
  tasks = tasks.filter(t => !t.completed);
  saveAndRender();
};

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

render();
