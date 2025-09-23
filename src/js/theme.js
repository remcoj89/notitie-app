"use strict";

/*
 * Initialize theme based on user's system preference or previously selected theme
 */

const storedTheme = localStorage.getItem("theme");
const systemThemeIsDark =
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = storedTheme ?? (systemThemeIsDark ? "dark" : "light");
document.documentElement.setAttribute("data-theme", initialTheme);

const toggleTheme = function () {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
};

/*
 * Toggle theme and store the preference in localStorage
 */

const themeToggleBtn = document.querySelector("[data-theme-toggler]");

// Ensure the DOM is fully loaded before attaching event listeners
window.addEventListener("DOMContentLoaded", function () {
  // Ensure the theme is set correctly on page load
  const themeBtn = document.querySelector("[data-theme-toggler]");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }
});
