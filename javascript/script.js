/* ==========================================================
   Mekuanint Assefa - Portfolio JavaScript
   Features:
   1. Contact form validation (preventDefault + feedback)
   2. Dark / Light mode toggle (classList.toggle)
   3. Time-based greeting in the hero section
   4. Project category filter buttons
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. CONTACT FORM VALIDATION (mandatory) ---------- */
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  // Simple email pattern: text@text.text with no spaces
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a red (error) or green (success) message inside #formFeedback
  function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.className = "mt-3 mb-0 " + type; // "error" or "success"
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    // Remove old red borders
    [nameInput, emailInput, messageInput].forEach(function (field) {
      field.classList.remove("is-invalid");
    });

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Check that no field is empty
    if (name === "" || email === "" || message === "") {
      if (name === "") nameInput.classList.add("is-invalid");
      if (email === "") emailInput.classList.add("is-invalid");
      if (message === "") messageInput.classList.add("is-invalid");
      showFeedback("Please fill in your name, email, and message.", "error");
      return;
    }

    // Check that the email format is valid
    if (!emailPattern.test(email)) {
      emailInput.classList.add("is-invalid");
      showFeedback("Please enter a valid email address, like name@example.com.", "error");
      return;
    }

    // All checks passed
    showFeedback("Thank you, " + name + ". Your message was sent.", "success");
    form.reset();
  });


  /* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = themeToggle.querySelector("i");

  // Update the button text and icon to match the current mode
  function updateThemeButton(isDark) {
    themeLabel.textContent = isDark ? "Light" : "Dark";
    themeIcon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    // Also tells Bootstrap components to use their dark colors
    document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  }

  // Restore the visitor's last choice (if the browser allows storage)
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
    }
  } catch (e) { /* storage blocked: ignore */ }
  updateThemeButton(document.body.classList.contains("dark-mode"));

  themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode"); // returns true if class was added
    updateThemeButton(isDark);
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) { /* ignore */ }
  });


  /* ---------- 3. TIME-BASED GREETING ---------- */
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let greetingText;

  if (hour < 12) {
    greetingText = "Good morning, welcome";
  } else if (hour < 18) {
    greetingText = "Good afternoon, welcome";
  } else {
    greetingText = "Good evening, welcome";
  }
  greeting.textContent = greetingText;


  /* ---------- 4. PROJECT CATEGORY FILTER ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const category = button.getAttribute("data-filter");

      // Mark the clicked button as active
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      // Show matching cards, hide the rest
      projectItems.forEach(function (item) {
        const matches = category === "all" || item.getAttribute("data-category") === category;
        item.classList.toggle("d-none", !matches);
      });
    });
  });


  /* ---------- Extras ---------- */
  // Close the mobile menu after a link is tapped
  const navMenu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // Footer year always shows the current year
  document.getElementById("year").textContent = new Date().getFullYear();
});
