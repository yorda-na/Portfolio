/* Portfolio interactions: Yordanos Andualem
   Bootstrap's own JavaScript handles the navbar menu, the project modals, and the scrollspy.
   My code below handles:
   1. Dynamic greeting       4. Animated skill bars
   2. Dark/light theme       5. Contact form validation
   3. Project filter         6. Closing the mobile menu after a click */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Dynamic greeting based on the visitor's local time */
  const hour = new Date().getHours();
  const part = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  document.getElementById("greeting").textContent = `${part}, welcome to my portfolio.`;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* 2. Theme switch using Bootstrap's data-bs-theme attribute, remembered with localStorage */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    const isLight = theme === "light";
    themeBtn.textContent = isLight ? "Dark mode" : "Light mode";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-bs-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* 3. Project filter (Bootstrap's d-none class hides a card) */
  const filterButtons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.filter;
      filterButtons.forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      projects.forEach(p => {
        const match = type === "all" || p.dataset.category.split(" ").includes(type);
        p.classList.toggle("d-none", !match);
      });
    });
  });

  /* 4. Skill bars fill when they scroll into view */
  const bars = document.querySelectorAll(".progress-bar");
  const fill = bar => { bar.style.width = bar.dataset.level + "%"; };
  if ("IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { fill(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    bars.forEach(b => barObserver.observe(b));
  } else {
    bars.forEach(fill);
  }

  /* 5. Contact form validation (Bootstrap's is-invalid / is-valid classes show the messages) */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const message = document.getElementById("message");
  const count = document.getElementById("count");

  const rules = {
    name:    { min: 2,  empty: "Enter your full name.", short: "Your name must have at least 2 characters." },
    email:   { empty: "Enter your email address." },
    subject: { min: 3,  empty: "Enter a subject.",      short: "The subject must have at least 3 characters." },
    message: { min: 10, empty: "Write a message.",      short: "The message must have at least 10 characters." }
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");
    const rule = rules[id];
    const value = input.value.trim();
    let text = "";

    if (!value) text = rule.empty;
    else if (rule.min && value.length < rule.min) text = rule.short;
    else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      text = "Enter a valid email address, for example name@example.com.";
    }

    error.textContent = text;
    input.classList.toggle("is-invalid", Boolean(text));
    input.classList.toggle("is-valid", !text);
    input.setAttribute("aria-invalid", String(Boolean(text)));
    return !text;
  }

  Object.keys(rules).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) validateField(id);
    });
  });

  message.addEventListener("input", () => { count.textContent = `${message.value.length}/500`; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "";
    const results = Object.keys(rules).map(validateField);
    if (results.includes(false)) {
      form.querySelector(".is-invalid").focus();
      return;
    }
    // No server is connected, so the message is not sent anywhere.
    status.textContent = "Thank you. Your message passed validation (demo form, nothing was sent).";
    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    count.textContent = "0/500";
  });

  /* 6. Close the mobile menu after a link is clicked */
  const navMenu = document.getElementById("navMenu");
  navMenu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });
});
