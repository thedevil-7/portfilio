/**
 * Mohit Gehlot - Theme Controller (Dark / Light Mode)
 * Handles persistence, system preference detection, and UI state synchronization.
 */

(function () {
  const THEME_STORAGE_KEY = "mohit_portfolio_theme";

  // Function to determine initial theme
  function getPreferredTheme() {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme) {
      return storedTheme;
    }
    // Check OS preference
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  // Apply theme to <html> element
  function applyTheme(theme) {
    const root = document.documentElement;
    const isDark = theme === "dark";

    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }

    localStorage.setItem(THEME_STORAGE_KEY, theme);
    updateToggleButtons(theme);

    // Dispatch event for components that need to respond
    window.dispatchEvent(new CustomEvent("portfolioThemeChanged", { detail: { theme } }));
  }

  // Update theme toggle buttons (icons, labels, tooltips)
  function updateToggleButtons(theme) {
    const isDark = theme === "dark";
    const iconName = isDark ? "light_mode" : "dark_mode";
    const labelText = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";

    document.querySelectorAll(".theme-toggle-icon").forEach((iconEl) => {
      iconEl.textContent = iconName;
    });

    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.setAttribute("title", labelText);
      btn.setAttribute("aria-label", labelText);
    });

    document.querySelectorAll(".theme-toggle-label").forEach((labelEl) => {
      labelEl.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  // Toggle between dark and light
  window.toggleTheme = function () {
    const currentTheme = document.documentElement.classList.contains("light") ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    if (typeof showToast === "function") {
      showToast(nextTheme === "dark" ? "🌙 Dark mode enabled" : "☀️ Light mode enabled", "info", 2000);
    }
  };

  // Expose helper to set theme explicitly
  window.setTheme = function (theme) {
    if (theme === "dark" || theme === "light") {
      applyTheme(theme);
    }
  };

  // Initialize theme on DOM ready
  document.addEventListener("DOMContentLoaded", () => {
    const currentTheme = document.documentElement.classList.contains("light") ? "light" : "dark";
    updateToggleButtons(currentTheme);

    // Bind theme toggle buttons
    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        window.toggleTheme();
      });
    });

    // Listen for OS system theme changes
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          applyTheme(e.matches ? "dark" : "light");
        }
      });
    }
  });
})();
