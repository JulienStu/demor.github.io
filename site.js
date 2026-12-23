// Shared header and footer for every page.
// Edit the nav or footer here; pages only contain empty placeholders:
//   <header class="site-header"></header> ... <footer class="site-footer"></footer>
//   <script src="site.js" defer></script>   (use ../../site.js in battalion pages)
(function () {
  // Folder this script lives in = site root, works on file://, GitHub Pages subpaths and custom domains.
  const base = new URL(".", document.currentScript.src);
  const url = (path) => new URL(path, base).href;

  const NAV = [
    { href: "history.html", label: "Geschichte" },
    { href: "character.html", label: "Mitglieder" },
    { href: "events.html", label: "Events" },
    { href: "advent.html", label: "Adventskalender 2026" },
  ];

  // Figure out which nav entry is the current page.
  let current = location.pathname;
  if (current.endsWith("/")) current += "index.html";
  let ariaCurrent = "page";
  // The 404 page can appear at any address, so it never counts as a battalion page.
  const isNotFound = document.body.classList.contains("not-found");
  if (current.includes("/battalion/") && !isNotFound) {
    current = new URL("character.html", base).pathname;
    ariaCurrent = "true";
  }

  const navItems = NAV.map(({ href, label }) => {
    const full = url(href);
    const active = new URL(full).pathname === current;
    return `<li><a href="${full}"${active ? ` aria-current="${ariaCurrent}"` : ""}>${label}</a></li>`;
  }).join("\n");

  const header = document.querySelector(".site-header");
  if (header) {
    header.innerHTML = `
      <a class="home" href="${url("index.html")}">
        <img src="${url("img/DeMorIcon.png")}" alt="Orden von De Mor – Startseite" />
        <span class="brand">Orden von De Mor</span>
      </a>
      <nav class="site-nav" aria-label="Hauptnavigation">
        <ul>
          ${navItems}
        </ul>
      </nav>`;
  }

  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.innerHTML = `
      <img src="${url("img/DeMorIcon.png")}" width="1393" height="1465" loading="lazy" alt="" />
      <span>Orden von De Mor · ESO</span>`;
  }
})();
