const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const toggleLoginPassword = document.getElementById("toggleLoginPassword");
const toggleRegisterPassword = document.getElementById(
  "toggleRegisterPassword",
);
const toggleRegisterConfirmPassword = document.getElementById(
  "toggleRegisterConfirmPassword",
);

function togglePassword(inputId, iconElement) {
  const input = document.getElementById(inputId);

  if (input.type === "password") {
    input.type = "text";
    iconElement.className = "bi bi-eye-slash password-toggle";
  } else {
    input.type = "password";
    iconElement.className = "bi bi-eye password-toggle";
  }
}

if (toggleLoginPassword) {
  toggleLoginPassword.addEventListener("click", function () {
    togglePassword("loginPassword", this);
  });
}

if (toggleRegisterPassword) {
  toggleRegisterPassword.addEventListener("click", function () {
    togglePassword("registerPassword", this);
  });
}

if (toggleRegisterConfirmPassword) {
  toggleRegisterConfirmPassword.addEventListener("click", function () {
    togglePassword("registerConfirmPassword", this);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const message = document.getElementById("loginMessage");

    message.className = "text-danger small mb-3";
    message.textContent = "";

    if (!email || !password) {
      message.textContent = "Please fill in all fields.";
      return;
    }

    try {
      const response = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json(); 

      if (!response.ok) {
        message.textContent = data.message || "Login failed.";
        return;
      }

      window.location.href = `/dashboard?userId=${data.userId}`;

    } catch (error) {
      console.error(error);
      message.textContent = "Server error. Please try again.";
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();
    const confirmPassword = document
      .getElementById("registerConfirmPassword")
      .value.trim();

    const registerMessage = document.getElementById("registerMessage");

    registerMessage.className = "text-danger small mb-3";
    registerMessage.textContent = "";

    if (
      name === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      registerMessage.textContent = "Please fill in all fields.";
      return;
    }

    if (password.length < 6) {
      registerMessage.textContent = "Password must be at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
      registerMessage.textContent = "Passwords do not match.";
      return;
    }

    registerMessage.className = "text-success small mb-3";
    registerMessage.textContent = "Registration form is valid.";

    console.log("Register Data:", { name, email, password });
  });
}
