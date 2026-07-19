document.addEventListener("DOMContentLoaded", function () {
  var content = document.querySelector(".post-content");
  var tocRoot = document.getElementById("toc-scrollable-div");
  if (!content || !tocRoot) return;

  var headings = Array.prototype.slice.call(content.querySelectorAll("h1, h2, h3, h4, h5"));
  if (!headings.length) {
    tocRoot.innerHTML = '<p class="toc-empty">No sections</p>';
    return;
  }

  function slugify(text) {
    return text.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
  }

  var usedIds = {};
  var list = document.createElement("ul");

  headings.forEach(function (h) {
    if (h.id) {
      usedIds[h.id] = true;
    } else {
      var base = slugify(h.textContent) || "section";
      var id = base, n = 1;
      while (usedIds[id]) { id = base + "-" + (n++); }
      usedIds[id] = true;
      h.id = id;
    }

    var level = h.tagName.toUpperCase(); // H1..H5
    var li = document.createElement("li");
    li.className = "toc-" + level;
    var a = document.createElement("a");
    a.href = "#" + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
  });
  tocRoot.appendChild(list);

  var links = Array.prototype.slice.call(tocRoot.querySelectorAll("a"));
  var linkByHash = {};
  links.forEach(function (a) { linkByHash[a.getAttribute("href")] = a; });

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var hash = a.getAttribute("href");
      var target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", hash);
      }
    });
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = linkByHash["#" + entry.target.id];
        if (!link || !entry.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
      });
    }, { rootMargin: "0px 0px -70% 0px", threshold: 0 });

    headings.forEach(function (h) { observer.observe(h); });
  }
});
