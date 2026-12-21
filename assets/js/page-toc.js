/* "On this page" panel on the right side of wide screens.
   Built from the headings of the page; highlights the section being read.
   Lists also the Wooclap live-question boxes of the page, if any.
   Disable on a page with `toc_panel: false` in the front matter. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var root = document.documentElement;
    if (root.getAttribute("data-toc-panel") === "false") return;

    var main = document.querySelector("#main-content main") || document.querySelector(".main-content");
    if (!main) return;

    var headings = Array.prototype.filter.call(
      main.querySelectorAll("h1[id], h2[id], h3[id]"),
      function (h) {
        return !h.closest("details, blockquote, .page-toc") && !h.classList.contains("no_toc");
      }
    );
    if (headings.length < 3) return;

    function text(el) {
      return (el.textContent || "").replace(/\s+/g, " ").trim();
    }

    var top = Math.min.apply(null, headings.map(function (h) { return +h.tagName[1]; }));

    var panel = document.createElement("aside");
    panel.className = "page-toc";
    panel.setAttribute("aria-label", "On this page");

    var title = document.createElement("p");
    title.className = "page-toc-title";
    title.textContent = "On this page";
    panel.appendChild(title);

    var list = document.createElement("ul");
    var links = [];
    headings.forEach(function (h) {
      var li = document.createElement("li");
      li.className = "page-toc-level-" + (+h.tagName[1] - top + 1);
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = text(h);
      li.appendChild(a);
      list.appendChild(li);
      links.push(a);
    });
    panel.appendChild(list);

    var questions = main.querySelectorAll("blockquote.wooclap-title[id]");
    if (questions.length) {
      var qt = document.createElement("p");
      qt.className = "page-toc-title page-toc-questions";
      qt.textContent = "Live questions";
      panel.appendChild(qt);
      var ql = document.createElement("ul");
      ql.className = "page-toc-qlist";
      Array.prototype.forEach.call(questions, function (q) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + q.id;
        a.textContent = q.id.toUpperCase();
        li.appendChild(a);
        ql.appendChild(li);
      });
      panel.appendChild(ql);
    }

    document.body.appendChild(panel);
    root.classList.add("has-page-toc");

    /* Highlight the heading currently at the top of the window. */
    var current = null;
    function setActive(i) {
      if (current === i) return;
      if (current !== null) links[current].classList.remove("active");
      current = i;
      if (i === null) return;
      links[i].classList.add("active");
      var a = links[i], pr = panel.getBoundingClientRect(), ar = a.getBoundingClientRect();
      if (ar.top < pr.top + 30 || ar.bottom > pr.bottom - 10) {
        panel.scrollTop += ar.top - pr.top - pr.height / 3;
      }
    }
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var y = 90, idx = null;
        for (var i = 0; i < headings.length; i++) {
          if (headings[i].getBoundingClientRect().top <= y) idx = i; else break;
        }
        if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight - 2) idx = headings.length - 1;
        setActive(idx === null ? 0 : idx);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  });
})();
