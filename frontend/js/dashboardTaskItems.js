
const userId = new URLSearchParams(window.location.search).get('userId');

// code for popup
function renderDashboard(cards) {
  const days = {
    monday: [], tuesday: [], wednesday: [], thursday: [], friday: []
  };

  cards.forEach(card => {
    const day = new Date(card.date)
      .toLocaleDateString('en-US', { weekday: 'long' })
      .toLowerCase();
    if (days[day] !== undefined) days[day].push(card);
  });

  Object.keys(days).forEach(day => renderColumn(day, days[day]));

  const map = {};
  cards.forEach(card => map[card._id] = card);

  document.querySelectorAll('.task-card').forEach(el => {
    el.addEventListener('click', () => {
      const t = map[el.dataset.id];
      if (!t) return;

      const fmt = m => m >= 60 ? `${Math.floor(m/60)}h ${m % 60 ? m % 60 + 'm' : ''}`.trim() : `${m} min`;
      const fmtDate = d => d ? new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

      // header
      const color = t.subjectColor || '#1D9E75';
      document.getElementById('modalSubjectDot').style.background  = color;
      document.getElementById('modalSubjectDot2').style.background = color;
      document.getElementById('modalSubjectCrumb').textContent     = t.subjectName || '—';

      // left panel
      document.getElementById('modalTitle').textContent       = t.title       || 'Untitled';
      document.getElementById('modalDescription').textContent = t.note        || '—';

      const noteWrap = document.getElementById('modalNoteWrap');
      if (noteWrap) noteWrap.style.display = 'none'; // note is already used as description

      // status badge
      document.getElementById('modalStatusBadge').innerHTML = t.completed
        ? `<span class="badge rounded-pill text-bg-success d-inline-flex align-items-center gap-1"><i class="bi bi-check"></i> Completed</span>`
        : `<span class="badge rounded-pill text-bg-secondary">Pending</span>`;

      // priority badge
      const pColors = {
        high:   ['#FAECE7', '#712B13'],
        medium: ['#FAEEDA', '#633806'],
        low:    ['#EAF3DE', '#27500A'],
      };
      const [bg, fg] = pColors[t.priority?.toLowerCase()] || ['#F1EFE8', '#444441'];
      document.getElementById('modalPriorityBadge').innerHTML =
        `<span class="badge rounded-pill" style="background:${bg};color:${fg};">${t.priority || '—'} priority</span>`;

      // right panel
      document.getElementById('modalSubject').textContent  = t.subjectName    || '—';
      document.getElementById('modalDueDate').textContent  = fmtDate(t.dueDate);
      document.getElementById('modalDate').textContent     = fmtDate(t.date);
      document.getElementById('modalPriority').textContent = t.priority       || '—';
      document.getElementById('modalPlanned').textContent  = t.plannedMinutes ? fmt(t.plannedMinutes) + ' planned' : '—';
      document.getElementById('modalActual').textContent   = t.actualMinutes  ? fmt(t.actualMinutes)  + ' actual'  : '';

      bootstrap.Modal.getOrCreateInstance(
        document.getElementById('taskModal')
      ).show();
    });
  });
}

(function () {
  const today = new Date();
  const todayDay = today.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat

  // Find Monday of the current week
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((todayDay + 6) % 7));

  const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

  document.querySelectorAll('.weekday-header[data-day]').forEach(el => {
    const dayOffset = parseInt(el.dataset.day) - 1; // 0 = Mon, 4 = Fri
    const date = new Date(monday);
    date.setDate(monday.getDate() + dayOffset);

    // Fill in the date label
    el.querySelector('.day-date').textContent = fmt.format(date);

    // Highlight today
    if (date.toDateString() === today.toDateString()) {
      el.classList.add('today');
    }
  });
})();

//-----------------------------------------
// Load the data for the dashboard
//-----------------------------------------

// js/dashboardTaskItems.js

function getCurrentWeekRange() {
  const today  = new Date();
  const day    = today.getDay();
  const monday = new Date(today);
  const sunday = new Date(today);

  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return { monday, sunday };
}

function filterCurrentWeek(taskItems) {
  const { monday, sunday } = getCurrentWeekRange();
  return taskItems.filter(item => {
    const d = new Date(item.date);
    return d >= monday && d <= sunday;
  });
}

function buildTaskMap(tasks) {
  const map = {};
  tasks.forEach(t => map[t._id.toString()] = t);
  return map;
}

// get?userId=6a08c89ec9e338a99f3d34cc
async function loadTaskItemsFromUser() {
  const res = await fetch(`/api/taskitems/get?userId=${userId}`);
  console.log(userId);
  if (!res.ok) throw new Error('Failed to load task items');
  return res.json();
}

async function loadTasksFromUser() {
  const res = await fetch(`/api/tasks/get?userId=${userId}`);
  if (!res.ok) throw new Error('Failed to load tasks');
  return res.json();
}

async function createListOfTaskCards() {
  const taskItems = await loadTaskItemsFromUser();
  const tasks     = await loadTasksFromUser();

  console.log('taskItems count:', taskItems.length);
  console.log('tasks count:', tasks.length);
  console.log('first taskItem:', taskItems[0]);
  console.log('first task:', tasks[0]);

  const taskMap  = buildTaskMap(tasks);
  const thisWeek = filterCurrentWeek(taskItems);

  console.log('thisWeek count:', thisWeek.length);
  console.log('taskMap keys:', Object.keys(taskMap));
  console.log('looking up:', thisWeek[0]?.taskId);

  return thisWeek.map(item => {
    const task = taskMap[item.taskId?.toString()];
    console.log('task found:', task);
    return new TaskCard(task, item);
  });
}

function renderColumn(dayName, cards) {
  const col = document.getElementById(dayName);
  if (!col) return;

  if (cards.length === 0) {
    col.innerHTML = '<p class="text-muted ps-2" style="font-size:13px;">No tasks</p>';
    return;
  }

  col.innerHTML = cards.map(card => card.convertCardDataToHTML()).join('');
}

// function renderDashboard(cards) {
//   const days = {
//     monday: [], tuesday: [], wednesday: [], thursday: [], friday: []
//   };

//   cards.forEach(card => {
//     const day = new Date(card.date)
//       .toLocaleDateString('en-US', { weekday: 'long' })
//       .toLowerCase();
//     if (days[day] !== undefined) days[day].push(card);
//   });

//   Object.keys(days).forEach(day => renderColumn(day, days[day]));

//   // attach modal click listeners
//   const map = {};
//   cards.forEach(card => map[card._id] = card);

//   document.querySelectorAll('.task-card').forEach(el => {
//     el.addEventListener('click', () => {
//       const card = map[el.dataset.id];
//       if (!card) return;

//       document.getElementById('modalTitle').textContent       = card.title;
//       document.getElementById('modalSubject').textContent     = card.subjectName;
//       document.getElementById('modalDueDate').textContent     = card.dueDateLabel;
//       document.getElementById('modalPriority').textContent    = card.priority;
//       document.getElementById('modalCompleted').textContent   = card.completed ? 'Completed' : 'In progress';
//       document.getElementById('modalDescription').textContent = card.note;

//       new bootstrap.Modal(document.getElementById('taskModal')).show();
//     });
//   });
// }

// trigger on page load
async function init() {
  try {
    console.log("Test1");
    const cards = await createListOfTaskCards();
    console.log("Test2");
    renderDashboard(cards);
    console.log("Test3");
  } catch (err) {
    console.error('Dashboard failed to load', err);
  }
}

init();

