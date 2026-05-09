const USER_ID = window.USER_ID;

async function loadNavbar() {
  const res = await fetch('/navbar.html');
  const html = await res.text();

  document.body.insertAdjacentHTML('afterbegin', html);

  initNavbar();
}

function initNavbar() {
  if (!USER_ID) return;

  document.getElementById('navDashboard').href = `/dashboard.html?userId=${USER_ID}`;
  document.getElementById('navTasks').href = `/task.html?userId=${USER_ID}`;
  document.getElementById('navSubjects').href = `/subject.html?userId=${USER_ID}`;
}

async function logout() {
  try {
    await fetch('/api/logout', { method: 'POST' });
  } catch (err) {
    console.error(err);
  }
  window.location.href = '/register.html';
}

// automatisch laden
document.addEventListener('DOMContentLoaded', loadNavbar);