// Restore the saved day/night preference before the styles are painted.
(() => {
  const root = document.documentElement;
  const bar = document.querySelector('meta[name=theme-color]');
  const device = matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'schwimmen-theme';
  const colors = { dia:'#bbdcf1', noche:'#283489' };
  let chosen = null;
  let button;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'dia' || saved === 'noche') chosen = saved;
  } catch { /* The switch still works when storage is unavailable. */ }

  function apply(theme) {
    root.dataset.theme = theme;
    bar.content = colors[theme];
    button?.setAttribute('aria-label', theme === 'noche' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  apply(chosen || (device.matches ? 'noche' : 'dia'));
  device.addEventListener('change', event => {
    if (!chosen) apply(event.matches ? 'noche' : 'dia');
  });

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    apply(root.dataset.theme);
    button.hidden = false;
    button.addEventListener('click', () => {
      chosen = root.dataset.theme === 'noche' ? 'dia' : 'noche';
      apply(chosen);
      try { localStorage.setItem(storageKey, chosen); } catch { /* Keep the choice for this visit. */ }
    });
  });
})();
