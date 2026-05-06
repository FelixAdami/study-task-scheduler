const userId = localStorage.getItem("userId");

if (!userId) {
  window.location.href = "login.html";
}

const GET_SUBJECTS_URL = `http://localhost:3000/api/subjects/get?userId=${userId}`;
const CREATE_SUBJECT_URL = "http://localhost:3000/api/subjects/create";

const subjectsList = document.getElementById("subjectsList");
const subjectsMessage = document.getElementById("subjectsMessage");
const subjectForm = document.getElementById("subjectForm");
const subjectNameInput = document.getElementById("subjectName");
const subjectDescriptionInput = document.getElementById("subjectDescription");

async function loadSubjects() {
  try {
    const response = await fetch(GET_SUBJECTS_URL);
    const subjects = await response.json();

    if (!response.ok) {
      subjectsMessage.textContent =
        subjects.message || "Could not load subjects.";
      return;
    }

    subjectsList.innerHTML = "";

    if (subjects.length === 0) {
      subjectsList.innerHTML = `
        <div class="col-12">
          <p class="text-muted text-center">No subjects yet.</p>
        </div>
      `;
      return;
    }

    subjects.forEach((subject) => {
      const subjectCard = document.createElement("div");
      subjectCard.className = "col-12 col-md-6 col-lg-4";

      subjectCard.innerHTML = `
        <div class="card shadow-sm h-100 p-3">
          <h5>${subject.name}</h5>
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

if (subjectForm) {
  subjectForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = subjectNameInput.value.trim();
    const description = subjectDescriptionInput.value.trim();

    subjectsMessage.className = "text-danger small mb-3";
    subjectsMessage.textContent = "";

    if (name === "") {
      subjectsMessage.textContent = "Subject name is required.";
      return;
    }

    try {
      const response = await fetch(CREATE_SUBJECT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          name,
          description,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        subjectsMessage.textContent =
          data.message || "Could not create subject.";
        return;
      }

      subjectNameInput.value = "";
      subjectDescriptionInput.value = "";

      subjectsMessage.className = "text-success small mb-3";
      subjectsMessage.textContent = "Subject created successfully.";

      loadSubjects();
    } catch (error) {
      console.error(error);
      subjectsMessage.className = "text-danger small mb-3";
      subjectsMessage.textContent = "Could not connect to the server.";
    }
  });
}

loadSubjects();
