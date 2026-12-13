// Resolve the system preference before painting the first page, including file:// previews.
(() => {
  const root = document.documentElement;
  const browserColor = document.querySelector('meta[name="theme-color"]');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'l1j-appearance';
  let mode = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') mode = saved;
  } catch {}

  function apply() {
    const dark = mode === 'system' ? system.matches : mode === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    browserColor.content = dark ? '#141414' : '#fafaf9';
  }
  apply();
  system.addEventListener('change', () => { if (mode === 'system') apply() });

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const panel = document.getElementById('theme-options');
    const wrapper = toggle.parentElement;
    panel.querySelector('[value="' + mode + '"]').checked = true;
    function close(restore) {
      if (panel.hidden) return;
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (restore) toggle.focus({preventScroll:true});
    }
    toggle.addEventListener('click', () => {
      if (!panel.hidden) return close(true);
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      panel.querySelector(':checked').focus({preventScroll:true});
    });
    panel.addEventListener('change', event => {
      mode = event.target.value;
      try {
        if (mode === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, mode);
      } catch {}
      apply();
    });
    // Keep the radio group open for arrow-key navigation.
    panel.addEventListener('click', event => {
      if (event.target.matches('input') && !event.target.matches(':focus-visible')) close(true);
    });
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape' || (event.key === 'Enter' && !panel.hidden)) {
        event.preventDefault();
        close(true);
      }
    });
    document.addEventListener('pointerdown', event => { if (!wrapper.contains(event.target)) close(false) });
    document.addEventListener('focusin', event => { if (!wrapper.contains(event.target)) close(false) });
    document.addEventListener('scroll', () => close(false), {passive:true});
  });
})();
