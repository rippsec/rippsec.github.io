document.addEventListener("DOMContentLoaded", function () {
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  var empty = document.getElementById("search-empty");
  if (!input || !results) return;

  var indexUrl = input.getAttribute("data-index") || "/search.json";
  var posts = [];

  fetch(indexUrl)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      posts = data;
      if (input.value.trim()) render(input.value);
    })
    .catch(function () {
      if (empty) { empty.hidden = false; empty.textContent = "Search index failed to load."; }
    });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(query) {
    var q = query.trim().toLowerCase();
    results.innerHTML = "";

    if (!q) {
      if (empty) empty.hidden = true;
      return;
    }

    var matches = posts.filter(function (p) {
      var haystack = [p.title, (p.tags || []).join(" "), (p.categories || []).join(" "), p.excerpt || ""]
        .join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (!matches.length) {
      if (empty) { empty.hidden = false; empty.textContent = 'No results for "' + query + '".'; }
      return;
    }
    if (empty) empty.hidden = true;

    matches.forEach(function (p) {
      var li = document.createElement("li");
      var tags = (p.tags || []).map(function (t) { return "#" + escapeHtml(t); }).join(" ");
      li.innerHTML =
        '<a class="result-title" href="' + p.url + '">' + escapeHtml(p.title) + "</a>" +
        '<div class="result-meta">' + escapeHtml(p.date) + (tags ? " &middot; " + tags : "") + "</div>" +
        (p.excerpt ? '<div class="result-excerpt">' + escapeHtml(p.excerpt) + "</div>" : "");
      results.appendChild(li);
    });
  }

  var debounceTimer;
  input.addEventListener("input", function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { render(input.value); }, 120);
  });

  if (input.value) render(input.value);
});
