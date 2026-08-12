document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = document.getElementById("spinner");

  // Social Login Handlers
  document.getElementById("googleBtn").addEventListener("click", () => {
    console.log("Redirecting to Google OAuth...");
    // Implement Google Auth redirect/popup logic here
  });

  document.getElementById("githubBtn").addEventListener("click", () => {
    console.log("Redirecting to GitHub OAuth...");
    // Implement GitHub Auth redirect/popup logic here
  });

  // Toggle Password Visibility
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";

    eyeIcon.innerHTML = isPassword
      ? `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>`
      : `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>`;
  });

  // Helper functions
  const showError = (input, errorElement, message) => {
    input.closest(".input-group").classList.add("error");
    errorElement.textContent = message;
  };

  const clearError = (input, errorElement) => {
    input.closest(".input-group").classList.remove("error");
    errorElement.textContent = "";
  };

  emailInput.addEventListener("input", () =>
    clearError(emailInput, document.getElementById("emailError")),
  );
  passwordInput.addEventListener("input", () =>
    clearError(passwordInput, document.getElementById("passwordError")),
  );

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Form Submit Handler
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    if (!emailInput.value.trim()) {
      showError(
        emailInput,
        document.getElementById("emailError"),
        "Email address is required.",
      );
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(
        emailInput,
        document.getElementById("emailError"),
        "Please enter a valid email address.",
      );
      isValid = false;
    }

    if (!passwordInput.value) {
      showError(
        passwordInput,
        document.getElementById("passwordError"),
        "Password is required.",
      );
      isValid = false;
    } else if (passwordInput.value.length < 6) {
      showError(
        passwordInput,
        document.getElementById("passwordError"),
        "Password must be at least 6 characters.",
      );
      isValid = false;
    }

    if (!isValid) return;

    setLoadingState(true);

    setTimeout(() => {
      setLoadingState(false);
      alert("Login successful!");
      form.reset();
    }, 1500);
  });

  function setLoadingState(loading) {
    if (loading) {
      submitBtn.disabled = true;
      btnText.textContent = "Signing in...";
      spinner.style.display = "block";
    } else {
      submitBtn.disabled = false;
      btnText.textContent = "Sign In";
      spinner.style.display = "none";
    }
  }
});
