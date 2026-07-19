document.addEventListener("DOMContentLoaded", function () {
  var blocks = document.querySelectorAll(".post-content pre > code.language-mermaid");
  if (!blocks.length || typeof mermaid === "undefined") return;

  var sources = [];
  blocks.forEach(function (code) {
    var pre = code.parentElement;
    var div = document.createElement("div");
    div.className = "mermaid";
    div.textContent = code.textContent;
    sources.push(div.textContent);
    pre.replaceWith(div);
  });

  function mermaidTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "default" : "dark";
  }

  function renderAll() {
    mermaid.initialize({ startOnLoad: false, theme: mermaidTheme(), securityLevel: "strict" });
    var divs = document.querySelectorAll(".mermaid");
    divs.forEach(function (div, i) {
      div.removeAttribute("data-processed");
      div.innerHTML = sources[i];
    });
    mermaid.run();
  }

  renderAll();

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      setTimeout(renderAll, 0);
    });
  }
});
