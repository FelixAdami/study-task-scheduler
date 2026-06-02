const API_BASE = "/api/tasks";
const TASK_ITEMS_API_BASE = "/api/task-items";

let tasks = [];

function getUserId() {
  const userId =
    window.USER_ID ||
    localStorage.getItem("userId") ||
    new URLSearchParams(window.location.search).get("userId");

  if (!userId) {
    alert("No userId provided");
    return null;
  }

  return userId;
}

async function initTasks() {
  const userId = getUserId();
  if (!userId) return;

  initForm();
  initFilters();
  initTaskItemForm();

  await loadTasks();
}

async function loadTasks() {
  const userId = getUserId();
  if (!userId) return;

  const res = await fetch(`${API_BASE}/get?userId=${userId}`);
  tasks = await res.json();

  renderTasks();
  renderTaskItemDropdown();
}

function initForm() {
  const form = document.getElementById("taskForm");
  const cancelBtn = document.getElementById("cancelBtn");

  form.addEventListener("submit", submitTask);
  cancelBtn.addEventListener("click", resetForm);
}

async function submitTask(event) {
  event.preventDefault();

  const userId = getUserId();
  if (!userId) return;

  const data = {
    userId,
    title: taskTitle.value.trim(),
    description: taskDescription.value.trim(),
    subjectId: taskSubject.value || undefined,
    dueDate: taskDueDate.value || undefined,
    priority: taskPriority.value,
  };

  if (!data.title) {
    alert("Title required");
    return;
  }

  await fetch(`${API_BASE}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  resetForm();
  loadTasks();
}

function resetForm() {
  taskForm.reset();
  taskId.value = "";
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = [...tasks];

  if (filterSubject.value) {
    filtered = filtered.filter(
      (t) => String(t.subjectId) === filterSubject.value,
    );
  }

  if (filterStatus.value === "open") {
    filtered = filtered.filter((t) => !t.completed);
  }

  if (filterStatus.value === "done") {
    filtered = filtered.filter((t) => t.completed);
  }

  if (filterPriority.value) {
    filtered = filtered.filter((t) => t.priority === filterPriority.value);
  }

  filtered.forEach((task) => {
    list.innerHTML += `
      <div class="card mb-2">
        <div class="card-body">
          <strong>${task.title}</strong><br>
          <small>${task.description || ""}</small><br>
          <small>Due: ${formatDate(task.dueDate)}</small>
          ${renderImages(task.images)}

          <div class="mt-2">
            <button class="btn btn-sm btn-clean-primary"
              onclick="toggleDone('${task._id}', ${!task.completed})">
              ${task.completed ? "Open" : "Completed"}
            </button>

            <button class="btn btn-sm btn-clean-danger"
              onclick="deleteTask('${task._id}')">
              Delete
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function renderTaskItemDropdown() {
  const select = document.getElementById("taskItemTask");
  if (!select) return;

  select.innerHTML = '<option value="">Select task</option>';

  tasks.forEach((task) => {
    const option = document.createElement("option");
    option.value = task._id;
    option.textContent = task.title;
    option.dataset.subjectId = task.subjectId || "";

    select.appendChild(option);
  });
}

function initTaskItemForm() {
  const form = document.getElementById("taskItemForm");
  if (!form) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const taskSelect = document.getElementById("taskItemTask");
    const dateInput = document.getElementById("taskItemDate");

    const selectedOption = taskSelect.options[taskSelect.selectedIndex];

    const taskId = taskSelect.value;
    const subjectId = selectedOption.dataset.subjectId || null;
    const date = dateInput.value;

    if (!taskId || !date) {
      alert("Please select a task and date.");
      return;
    }

    await fetch(`${TASK_ITEMS_API_BASE}/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        taskId,
        subjectId,
        date,
      }),
    });

    form.reset();
    alert("Task item created.");
  });
}

function formatDate(date) {
  return date ? new Date(date).toLocaleDateString() : "No date";
}

function renderImages(images = []) {
  return images
    .map((img) => `<img src="${img}" style="max-width:80px;margin:2px">`)
    .join("");
}

async function deleteTask(id) {
  await fetch(`${API_BASE}/delete/${id}`, { method: "DELETE" });
  loadTasks();
}

async function toggleDone(id, completed) {
  await fetch(`${API_BASE}/modify/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });

  loadTasks();
}

function initFilters() {
  ["filterSubject", "filterStatus", "filterPriority"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderTasks);
  });
}

window.initTasks = initTasks;