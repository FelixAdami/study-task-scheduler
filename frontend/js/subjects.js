const SUBJECTS_API_URL = "http://localhost:3000/api/subjects";

const subjectsList = document.getElementById("subjectsList");
const subjectsMessage = document.getElementById("subjectsMessage");

async function loadSubjects() {
  try {
    const response = await fetch(SUBJECTS_API_URL);
    const subjects = await response.json();

    if (!response.ok) {
      subjectsMessage.textContent = "Could not load subjects.";
      return;
    }

    subjectsList.innerHTML = "";

    if (subjects.length === 0) {
      subjectsMessage.textContent = "No subjects found.";
      return;
    }

    subjects.forEach((subject) => {
      const subjectCard = document.createElement("div");
      subjectCard.className = "col-12 col-md-6 col-lg-4";

      subjectCard.innerHTML = `
        <div class="card shadow-sm h-100 p-3">
          <h5>${subject.name || subject.title || "Unnamed Subject"}</h5>
          <p class="mb-0 text-muted">
            ${subject.description || "No description available."}
          </p>
        </div>
      `;

      subjectsList.appendChild(subjectCard);
    });
  } catch (error) {
    console.error(error);
    subjectsMessage.textContent = "Could not connect to the server.";
  }
}

loadSubjects();
