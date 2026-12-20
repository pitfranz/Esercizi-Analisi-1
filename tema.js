(() => {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: light)');
  const storageKey = 'analisi1-tema';
  let choice;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch {}
  if (choice) root.dataset.theme = choice;

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    const currentTheme = () => choice ?? (preference.matches ? 'light' : 'dark');
    const updateLabel = () => {
      button.textContent = currentTheme() === 'dark' ? 'Tema chiaro' : 'Tema scuro';
    };

    button.addEventListener('click', () => {
      choice = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = choice;
      try { localStorage.setItem(storageKey, choice); } catch {}
      updateLabel();
    });
    preference.addEventListener('change', updateLabel);
    updateLabel();
    button.hidden = false;
  });
})();

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('header nav, header .top-actions');
  if (!nav) return;

  const style = document.createElement('style');
  style.textContent = ".materie-link#materie-link{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:2px solid currentColor;border-radius:8px;color:inherit;background:transparent;font:600 .875rem/1.2 \"IBM Plex Mono\",monospace;text-decoration:none;white-space:nowrap}.materie-link#materie-link:hover{text-decoration:underline}.materie-link#materie-link:focus-visible{outline:2px solid currentColor;outline-offset:3px}";
  document.head.append(style);
  nav.insertAdjacentHTML('beforeend', "<a class=\"materie-link\" id=\"materie-link\" href=\"https://pitfranz.github.io/materie/\">← Tutte le materie</a>");
});
