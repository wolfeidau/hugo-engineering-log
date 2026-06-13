/* theme.js — runtime theme switcher.
   Persists to localStorage under wb-theme.
   The inline boot script in <head> applies the values before paint so
   there's no FOUC; this file just wires up the toggle button and key. */
(function () {
  var doc = document.documentElement;

  function setTheme(t) {
    doc.setAttribute('data-theme', t);
    try { localStorage.setItem('wb-theme', t); } catch (e) {}
  }

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  // Keyboard shortcut: t cycles theme.
  // Ignore when typing in an input / textarea / contenteditable.
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 't') {
      var cur = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    }
  });
})();
