const root = document.documentElement;
const themeButton = document.querySelector("[data-theme-toggle]");
const themeModes = ["system", "light", "dark"];
const themeIcons = { system: "◐", light: "☀", dark: "☾" };
let theme = "system";

try {
  const savedTheme = localStorage.getItem("ruxin-theme");
  if (themeModes.includes(savedTheme)) theme = savedTheme;
} catch {
  // The selected theme still works for the current page without storage.
}

function applyTheme() {
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;

  const label = `Color theme: ${theme}. Activate to change.`;
  themeButton.textContent = themeIcons[theme];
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
    // Switching themes does not require storage.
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
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.querySelector(".navigation").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
  setMenuOpen(false);
  menuButton.focus();
});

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
