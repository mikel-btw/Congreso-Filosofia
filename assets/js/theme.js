(function () {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function isDark() {
    const value = saved();
    return value ? value === 'dark' : media.matches;
  }
  function apply(dark) {
    root.classList.toggle('dark', dark);
    const button = document.getElementById('theme-btn');
    if (!button) return;
    button.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
    button.firstElementChild.textContent = dark ? 'light_mode' : 'dark_mode';
  }

  apply(isDark());
  media.addEventListener('change', () => apply(isDark()));

  // Se llama desde layout.js cuando el botón ya existe
  window.initThemeButton = function () {
    apply(root.classList.contains('dark'));
    document.getElementById('theme-btn').addEventListener('click', () => {
      const dark = !root.classList.contains('dark');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      apply(dark);
    });
  };
})();
