export function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  const html = document.documentElement;

  // Apply saved theme
  const saved = localStorage.getItem("theme");
  if (saved === "light") {
    html.setAttribute("data-theme", "light");
    toggle.textContent = "☀️";
  } else {
    html.removeAttribute("data-theme");
    toggle.textContent = "🌙";
  }

  toggle.addEventListener("click", () => {
    const isLight = html.getAttribute("data-theme") === "light";

    if (isLight) {
      html.removeAttribute("data-theme");
      toggle.textContent = "🌙";
      localStorage.setItem("theme", "dark");
    } else {
      html.setAttribute("data-theme", "light");
      toggle.textContent = "☀️";
      localStorage.setItem("theme", "light");
    }
  });
}