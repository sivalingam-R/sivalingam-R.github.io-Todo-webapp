const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const dateTimeElement = document.getElementById("dateTime");

function updateDate() {
  const now = new Date();
  const options = { weekday: "long" }; // day name
  const dayName = now.toLocaleDateString(undefined, options);
  const date = now.toLocaleDateString(undefined, { day: "2-digit", month: "2-digit", year: "numeric" });
  dateTimeElement.textContent = `${dayName}, ${date}`;
}

updateDate(); // Run once when page loads




// Load saved tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTaskElement(taskText, false);
  taskInput.value = "";
  saveTasks();
}

function createTaskElement(text, completed) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const label = document.createElement("label");
  label.textContent = text;

  const id = "task-" + Date.now();
  checkbox.id = id;
  label.setAttribute("for", id);

  if (completed) {
    li.classList.add("completed");
  }

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    saveTasks();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete-btn";
  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    const checkbox = li.querySelector("input[type='checkbox']");
    const label = li.querySelector("label");
    tasks.push({
      text: label.textContent,
      completed: checkbox.checked
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => createTaskElement(task.text, task.completed));
}

 // Placeholder texts
    const placeholders = [
      "Create a To-Do",
      "Plan your day",
      "Write your goals",
      "Add a reminder",
      "Stay productive!"
    ];

    let index = 0;
    const input = document.getElementById("taskInput");

    // Change placeholder every 2 seconds
    setInterval(() => {
      input.placeholder = placeholders[index];
      index = (index + 1) % placeholders.length;
    }, 2000);