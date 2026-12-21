/* Light/dark toggle button (the button is in _includes/components/aux_nav.html).
   The theme itself is applied by window.eeaSetTheme, defined in head_custom.html. */
(function () {
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateButton(btn) {
    var dark = currentTheme() === "dark";
    /* show the icon of the theme you will switch TO */
    btn.innerHTML = '<svg width="18" height="18" aria-hidden="true"><use href="#' + (dark ? "svg-sun" : "svg-moon") + '"></use></svg>';
    var label = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn || !window.eeaSetTheme) return;
    updateButton(btn);
    btn.addEventListener("click", function () {
      window.eeaSetTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
    document.addEventListener("eea:themechange", function () { updateButton(btn); });

    /* Follow the operating-system setting until the visitor makes a choice. */
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        var stored = null;
        try { stored = localStorage.getItem("theme"); } catch (err) {}
        if (!stored) window.eeaSetTheme(e.matches ? "dark" : "light", false);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  });
})();
