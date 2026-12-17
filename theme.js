/* ==========================================================
   Mode sombre (tons bleus) avec bouton "soleil"
   À charger dans le <head> de chaque page :
   <script src="theme.js"></script>
   ========================================================== */
(function () {
  var KEY = "theme";

  // 1. Appliquer le thème tout de suite (évite le flash blanc au chargement)
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "dark") document.documentElement.classList.add("dark");

  // 2. Styles du mode sombre + du bouton
  var css = `
    .theme-toggle {
      display: inline-flex; align-items: center; justify-content: center;
      width: 40px; height: 40px; margin-left: 20px; padding: 0;
      vertical-align: middle; cursor: pointer;
      background: transparent; color: #3498db;
      border: 2px solid #3498db; border-radius: 50%;
      transition: background .3s, color .3s, transform .3s;
    }
    .theme-toggle:hover { transform: rotate(20deg); }
    .theme-toggle svg { width: 22px; height: 22px; }
    .theme-toggle.floating { position: fixed; top: 80px; right: 20px; z-index: 1001; margin: 0; background: #fff; }

    html.dark {
      --primary-color: #e8eefb;
      --accent-color: #5aa9ff;
      --accent-hover: #8cc4ff;
      --bg-color: #0a1226;
      --section-bg: #0f1b3d;
      --text-color: #e8eefb;
      --text-light: #9fb1d6;
    }
    html.dark nav { background-color: #0a1226; box-shadow: 0 2px 10px rgba(0,0,0,.6); }
    html.dark .card,
    html.dark .project-card,
    html.dark .block,
    html.dark .doc-list a,
    html.dark .cert-list li { background: #14244a; box-shadow: 0 5px 20px rgba(0,0,0,.35); }
    html.dark .project-img { background: #1b2f5e; color: #9fb1d6; }
    html.dark footer { background-color: #060b19; }
    html.dark .btn { color: #0a1226; }
    html.dark .btn-outline { color: var(--accent-color); }
    html.dark .btn-outline:hover { color: #0a1226; }
    html.dark .theme-toggle { background: #f5c542; border-color: #f5c542; color: #0a1226; }
    html.dark .theme-toggle.floating { background: #f5c542; }

    @media (max-width: 768px) { .theme-toggle { margin-left: 5px; } }
  `;
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // 3. Bouton soleil
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
            'stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/>' +
            '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.createElement("button");
    btn.className = "theme-toggle";
    btn.type = "button";
    btn.innerHTML = SUN;

    function refresh() {
      var dark = document.documentElement.classList.contains("dark");
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Désactiver le mode sombre" : "Activer le mode sombre");
      btn.title = dark ? "Désactiver le mode sombre" : "Activer le mode sombre";
    }

    btn.addEventListener("click", function () {
      var dark = document.documentElement.classList.toggle("dark");
      try { localStorage.setItem(KEY, dark ? "dark" : "light"); } catch (e) {}
      refresh();
    });

    var links = document.querySelector(".nav-links");
    if (links) {
      links.appendChild(btn);
    } else {
      btn.classList.add("floating");
      document.body.appendChild(btn);
    }
    refresh();
  });
})();
