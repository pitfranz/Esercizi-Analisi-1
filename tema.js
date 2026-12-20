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
