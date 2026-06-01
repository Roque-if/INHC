const THEME_KEY = 'preferredTheme';
const themes = ['theme-default', 'theme-alt'];

function setTheme(theme) {
  document.body.classList.remove(...themes);
  document.body.classList.add(theme);
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const current = themes.find(t => document.body.classList.contains(t)) || themes[0];
  const next = current === themes[0] ? themes[1] : themes[0];
  setTheme(next);
}

function initTheme() {
  const storedTheme = localStorage.getItem(THEME_KEY);
  const initial = themes.includes(storedTheme) ? storedTheme : themes[0];
  document.body.classList.add(initial);
  const toggle = document.getElementById('theme-toggle-btn');
  if (toggle) {
    toggle.addEventListener('click', toggleTheme);
  }
}

document.addEventListener('DOMContentLoaded', initTheme);
