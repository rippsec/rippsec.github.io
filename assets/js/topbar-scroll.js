(function () {
  var topbar = document.querySelector(".topbar");
  if (!topbar) return;

  var root = document.documentElement;
  var lastY = window.scrollY;
  var ticking = false;
  var JITTER = 6; // ignore sub-pixel/trackpad noise

  function syncHeight() {
    root.style.setProperty("--topbar-h", topbar.offsetHeight + "px");
  }

  function onScroll() {
    var currentY = Math.max(window.scrollY, 0);
    var delta = currentY - lastY;

    if (currentY <= topbar.offsetHeight) {
      topbar.classList.remove("is-hidden");
    } else if (Math.abs(delta) > JITTER) {
      if (delta > 0) {
        topbar.classList.add("is-hidden");
      } else {
        topbar.classList.remove("is-hidden");
      }
      lastY = currentY;
    }

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", syncHeight);
  syncHeight();
})();
