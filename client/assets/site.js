(() => {
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const closeNav = () => {
    if (!toggle || !nav) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) closeNav();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!nav.classList.contains('open')) return;
      const target = e.target;
      if (nav.contains(target) || toggle.contains(target)) return;
      closeNav();
    });
  }

  const copyStatus = document.createElement('span');
  copyStatus.className = 'sr-only';
  copyStatus.setAttribute('aria-live', 'polite');
  copyStatus.setAttribute('role', 'status');
  document.body.appendChild(copyStatus);

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    if (!ok) throw new Error('copy failed');
    return true;
  }

  document.addEventListener('click', async (e) => {
    const target = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
    if (!target || !target.closest) return;
    const btn = target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    const label = btn.querySelector('[data-copy-label]') || btn;
    const original = label.dataset.originalLabel || label.textContent.trim() || 'Copy';
    label.dataset.originalLabel = original;
    clearTimeout(btn._copyTimer);
    try {
      await copyText(text);
      label.textContent = 'Copied';
      btn.classList.add('copied');
      copyStatus.textContent = 'Copied to clipboard';
    } catch (_) {
      label.textContent = 'Copy failed';
      btn.classList.remove('copied');
      copyStatus.textContent = 'Copy failed';
    }
    btn._copyTimer = setTimeout(() => {
      label.textContent = original;
      btn.classList.remove('copied');
    }, 1600);
  });


  function applyTheme(theme, persist) {
    const next = theme === 'dark' ? 'dark' : 'light';
    const isDark = next === 'dark';
    document.documentElement.dataset.theme = next;
    if (persist) {
      try { localStorage.setItem('pgfluent-theme', next); } catch (_) {}
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#121619' : '#f7f7f5');
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const icon = btn.querySelector('.theme-toggle-icon');
      const label = btn.querySelector('.theme-toggle-label');
      if (icon) icon.textContent = isDark ? '[*]' : '[ ]';
      if (label) label.textContent = isDark ? 'Dark' : 'Light';
    }
  }

  function initThemeToggle() {
    const stored = (() => { try { return localStorage.getItem('pgfluent-theme'); } catch (_) { return null; } })();
    const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(stored === 'dark' || stored === 'light' ? stored : preferred, false);
    const btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }
  async function loadNpmDetails() {
    const versionEls = document.querySelectorAll('[data-npm-version]');
    if (!versionEls.length) return;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null;
    try {
      const res = await fetch('https://registry.npmjs.org/pg-fluent/latest', {
        headers: { 'Accept': 'application/json' },
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) return;
      const data = await res.json();
      const version = typeof data.version === 'string' ? data.version.trim() : '';
      if (!version) return;
      versionEls.forEach((el) => {
        const prefix = el.getAttribute('data-npm-version-prefix') ?? 'v';
        el.textContent = prefix + version;
        el.setAttribute('title', 'Latest published npm version');
      });
    } catch (_) {
      // Keep hardcoded fallback.
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  function enhanceAccessibility() {
    const main = document.getElementById('main');
    if (main && !main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    document.querySelectorAll('pre').forEach((pre) => {
      if (!pre.hasAttribute('tabindex')) pre.setAttribute('tabindex', '0');
    });
  }

  function init() {
    enhanceAccessibility();
    initThemeToggle();
    loadNpmDetails();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
