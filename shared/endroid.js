(function () {
  var KEY = "endroid-theme";
  function system() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function apply(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (_) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  apply(saved === "dark" || saved === "light" ? saved : system());

  window.endroidToggleTheme = function () {
    var cur = document.documentElement.getAttribute("data-theme") || system();
    apply(cur === "dark" ? "light" : "dark");
  };

  function setDrawer(open) {
    var d = document.getElementById("e-drawer");
    var btn = document.querySelector(".e-menu-btn");
    if (!d) return;
    d.classList.toggle("open", open);
    if (btn) btn.setAttribute("aria-expanded", String(open));
    if (open) {
      var closeBtn = d.querySelector("button");
      if (closeBtn) closeBtn.focus();
    } else if (btn) {
      btn.focus();
    }
  }

  window.endroidOpenDrawer = function () { setDrawer(true); };
  window.endroidCloseDrawer = function () { setDrawer(false); };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var d = document.getElementById("e-drawer");
      if (d && d.classList.contains("open")) setDrawer(false);
    }
  });
})();
