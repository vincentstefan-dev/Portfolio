// Day and night. The page starts with the visitor's last choice, or with what their device prefers
// (a short script in index.html sets that before anything is painted). The button switches and remembers.
const COLORS = { dia:'#fdf7ef', noche:'#2a3169' }; // the browser bar around the page

export function startTheme() {
  const root = document.documentElement;
  const button = document.querySelector('.theme');
  const bar = document.querySelector('meta[name=theme-color]');
  const device = matchMedia('(prefers-color-scheme: dark)');
  const chosen = () => { try { return localStorage.getItem('schwimmen-theme'); } catch { return null; } };

  function apply(theme) {
    root.dataset.theme = theme;
    bar.content = COLORS[theme];
    button.setAttribute('aria-label', theme === 'noche' ? 'Cambiar a modo día' : 'Cambiar a modo noche');
  }

  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'noche' ? 'dia' : 'noche';
    try { localStorage.setItem('schwimmen-theme', theme); } catch { /* private mode: lasts for this visit */ }
    apply(theme);
    if (!document.body.classList.contains('motion-paused')) button.querySelector('span').animate(
      [{ transform:'perspective(200px) rotateY(-180deg) scale(.7)' }, { transform:'none' }], { duration:480, easing:'cubic-bezier(.3,1.6,.5,1)' });
  });
  device.addEventListener?.('change', event => { if (!chosen()) apply(event.matches ? 'noche' : 'dia'); });
  apply(root.dataset.theme || 'dia');
}
