const taskList = document.getElementById("taskList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let theme = localStorage.getItem("theme") || "dark";

/* -------- تم -------- */
document.body.className = theme;
themeToggle.checked = theme === "light";

themeToggle.onchange = () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
  
  localStorage.setItem("theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
};

/* -------- نمایش -------- */
function render() {
  taskList.innerHTML = "";

  let done = tasks.filter(t => t.done).length;

  tasks.forEach((task, i) => {
    taskList.innerHTML += `
      <li class="task-item">
        <div>
          <input type="checkbox" onclick="toggle(${i})" ${task.done ? "checked" : ""}>
          <span style="${task.done ? 'text-decoration:line-through;opacity:.6' : ''}">
            ${task.text}
          </span>
        </div>
        <span class="delete-btn" onclick="del(${i})">✖</span>
      </li>
    `;
  });

  let percent = tasks.length ? (done / tasks.length) * 100 : 0;
  progressFill.style.width = percent + "%";
  progressText.innerText = `${done} از ${tasks.length} کار`;
}

/* -------- افزودن -------- */
function addTask() {
  const val = taskInput.value.trim();
  if (!val) return;

  tasks.push({ text: val, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  render();
}

/* -------- تیک -------- */
function toggle(i) {
  tasks[i].done = !tasks[i].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

/* -------- حذف -------- */
function del(i) {
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

/* شروع */
render();
