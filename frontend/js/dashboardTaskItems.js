const tasks = {
  "1": {
    title: "Math Homework",
    subject: "Math",
    description: "Solve exercises 1-20",
    dueDate: "2026-05-10",
    priority: "high",
    completed: false,
    images: ["https://via.placeholder.com/300"]
  }};



document.addEventListener('click', (e) => {
  const card = e.target.closest('.task-card');
  if (!card) return;

  const task = tasks[card.dataset.id];
  if (!task) return;

  document.getElementById('modalTitle').textContent = task.title;
  document.getElementById('modalSubject').textContent = task.subject;
  document.getElementById('modalDueDate').textContent = task.dueDate;
  document.getElementById('modalPriority').textContent = task.priority;
  document.getElementById('modalDescription').textContent = task.description;

  document.getElementById('modalCompleted').textContent =
    task.completed ? "Completed" : "Not completed";

  const imgContainer = document.getElementById('modalImages');
  imgContainer.innerHTML = "";

  (task.images || []).forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.className = "img-fluid mb-2";
    img.style.maxHeight = "200px";
    imgContainer.appendChild(img);
  });

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById('taskModal')
  ).show();
});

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