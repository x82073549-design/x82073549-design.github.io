const root = document.documentElement;
const themeButton = document.querySelector("[data-theme-toggle]");
const themeModes = ["system", "light", "dark"];
const themeIcons = { system: "◐", light: "☀", dark: "☾" };
let theme = "system";

try {
  const savedTheme = localStorage.getItem("ruxin-theme");
  if (themeModes.includes(savedTheme)) theme = savedTheme;
} catch {
  // The theme remains available for the current page if storage is disabled.
}

function applyTheme() {
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;

  themeButton.textContent = themeIcons[theme];
  const label = `Color theme: ${theme}. Activate to change.`;
  themeButton.title = label;
  themeButton.setAttribute("aria-label", label);
}

applyTheme();
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  theme = themeModes[(themeModes.indexOf(theme) + 1) % themeModes.length];
  try {
    localStorage.setItem("ruxin-theme", theme);
  } catch {
    // Switching the theme still works without storage.
  }
  applyTheme();
});

const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("#site-links");
menuButton.hidden = false;
menu.classList.add("is-collapsible");

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menu.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});
document.querySelector(".navigation").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
  setMenuOpen(false);
  menuButton.focus();
});

for (const button of document.querySelectorAll("[data-abstract-toggle]")) {
  const abstract = document.getElementById(button.getAttribute("aria-controls"));
  button.hidden = false;
  button.addEventListener("click", () => {
    abstract.hidden = !abstract.hidden;
    button.setAttribute("aria-expanded", String(!abstract.hidden));
  });
}

const progress = document.querySelector(".scroll-progress");
function updateProgress() {
  const max = Math.max(0, root.scrollHeight - window.innerHeight);
  progress.hidden = max === 0;
  progress.max = max || 1;
  progress.value = window.scrollY;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
const resizeObserver = new ResizeObserver(updateProgress);
resizeObserver.observe(document.querySelector("main"));
updateProgress();
