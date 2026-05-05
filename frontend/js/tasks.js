const API_BASE = '/api/tasks';

// In-memory state
let tasks = [];

/**
 * Read userId from global or URL
 */
function getUserId() {
  const userId =
    window.USER_ID ||
    new URLSearchParams(window.location.search).get('userId');

  if (!userId) {
    alert('No userId provided');
    return null;
  }

  return userId;
}

/**
 * Entry point for task logic (called by dashboard)
 */
async function initTasks() {
  const userId = getUserId();
  if (!userId) return;

  initForm();
  initFilters();
  await loadTasks();
}

/**
 * Load tasks from backend
 */
async function loadTasks() {
  const userId = getUserId();
  if (!userId) return;

  const res = await fetch(`${API_BASE}/get?userId=${userId}`);
  tasks = await res.json();
  renderTasks();
}

/**
 * Initialize task form behavior
 */
function initForm() {
  const form = document.getElementById('taskForm');
  const cancelBtn = document.getElementById('cancelBtn');

  form.addEventListener('submit', submitTask);
  cancelBtn.addEventListener('click', resetForm);
}

/**
 * Handle create task submission
 */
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
    images: taskImages.value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
  };

  if (!data.title) {
    alert('Title required');
    return;
  }

  await fetch(`${API_BASE}/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  resetForm();
  loadTasks();
}

/**
 * Reset form to create mode
 */
function resetForm() {
  taskForm.reset();
  taskId.value = '';
}

/**
 * Render tasks with applied filters
 */
function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  let filtered = [...tasks];

  if (filterSubject.value)
    filtered = filtered.filter(t => String(t.subjectId) === filterSubject.value);

  if (filterStatus.value === 'open')
    filtered = filtered.filter(t => !t.completed);

  if (filterStatus.value === 'done')
    filtered = filtered.filter(t => t.completed);

  if (filterPriority.value)
    filtered = filtered.filter(t => t.priority === filterPriority.value);

  filtered.forEach(task => {
    list.innerHTML += `
      <div class="card mb-2">
        <div class="card-body">
          <strong>${task.title}</strong><br>
          <small>${task.description || ''}</small><br>
          <small>Due: ${formatDate(task.dueDate)}</small>
          ${renderImages(task.images)}

          <div class="mt-2">
            <button class="btn btn-sm btn-success"
              onclick="toggleDone('${task._id}', ${!task.completed})">
              ${task.completed ? 'Undo' : 'Done'}
            </button>

            <button class="btn btn-sm btn-danger"
              onclick="deleteTask('${task._id}')">
              Delete
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

/**
 * Helpers
 */
function formatDate(date) {
  return date ? new Date(date).toLocaleDateString() : 'No date';
}

function renderImages(images = []) {
  return images
    .map(img => `<img src="${img}" style="max-width:80px;margin:2px">`)
    .join('');
}

/**
 * Actions
 */
async function deleteTask(id) {
  await fetch(`${API_BASE}/delete/${id}`, { method: 'DELETE' });
  loadTasks();
}

async function toggleDone(id, completed) {
  await fetch(`${API_BASE}/modify/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });

  loadTasks();
}

/**
 * Filters
 */
function initFilters() {
  ['filterSubject', 'filterStatus', 'filterPriority'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderTasks);
  });
}

// Expose entry point for dashboard
window.initTasks = initTasks;