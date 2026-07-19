(function () {
  var STORAGE_KEY = "theme";
  var root = document.documentElement;

  function getStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function setStored(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) {}
  }
  function systemPref() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  function apply(theme) {
    root.setAttribute("data-theme", theme);
  }
  function label(theme) {
    return theme === "dark" ? "[ dark ]" : "[ light ]";
  }

  var current = getStored() || systemPref();
  apply(current);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    btn.textContent = label(current);
    btn.addEventListener("click", function () {
      current = current === "dark" ? "light" : "dark";
      apply(current);
      setStored(current);
      btn.textContent = label(current);
    });
  });

  if (!getStored() && window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function (e) {
      if (getStored()) return;
      current = e.matches ? "light" : "dark";
      apply(current);
      var btn = document.getElementById("theme-toggle");
      if (btn) btn.textContent = label(current);
    });
  }
})();
