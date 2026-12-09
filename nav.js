// Navegación principal: enlace activo (aria-current="page") y menú móvil
(() => {
  const nav = document.querySelector("[data-nav]");
  const menuBtn = document.querySelector(".nav__menu");
  const slug = (pathname) => {
    const last = pathname.replace(/\/+$/, "").split("/").filter(Boolean).pop() || "";
    return last.replace(/\.html$/i, "") || "index";
  };
  const page = slug(location.pathname);
  const blogCats = [
    ["nutricion", "Nutrición y detox"],
    ["spa", "Spa y balnearios"],
    ["hoteles", "Hoteles wellness"],
    ["yoga", "Yoga y meditación"],
  ].map(([cat, label]) => ({ href: `/?cat=${cat}`, cat, label }));
  const pageCat = {
    index: "",
    "los-mejores-balnearios-en-espana": "spa",
    "mejores-spa-espana": "spa",
    "retiros-yoga-cerca-barcelona": "yoga",
    "retiros-yoga-cerca-madrid": "yoga",
    "los-5-mejores-retiros-detox-en-espana": "nutricion",
    "mejores-hoteles-wellness-de-espana": "hoteles",
    "que-es-un-retiro-ayurvedico-y-que-incluye": "nutricion",
  };
  const blogPages = Object.keys(pageCat);

  // Categorías solo para el menú móvil (nav__links va oculto en desktop)
  const linksNav = nav?.querySelector(".nav__links");
  if (linksNav && !linksNav.querySelector("a")) {
    linksNav.innerHTML = blogCats.map(({ href, label }) => `<a href="${href}">${label}</a>`).join("");
  }

  // Menú móvil: se construye a partir de las categorías
  let panel;
  if (nav && menuBtn) {
    const defs = document.querySelector("svg defs");
    if (defs && !document.getElementById("i-close")) {
      defs.insertAdjacentHTML("beforeend", '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>');
    }
    const login = nav.querySelector(".nav__login");
    const saved = nav.querySelector(".nav__actions a.icon-btn");
    panel = document.createElement("div");
    panel.className = "mnav";
    panel.id = "menu-movil";
    panel.hidden = true;
    panel.innerHTML = `
      <nav class="mnav__links" aria-label="Categorías">
        ${[...nav.querySelectorAll(".nav__links a")].map((a) => `<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("")}
      </nav>
      <div class="mnav__actions">
        ${saved ? `<a class="btn btn--ghost" href="${saved.getAttribute("href")}"><svg class="ic"><use href="#i-heart"/></svg>Guardados</a>` : ""}
        ${login ? `<a class="btn btn--primary" href="${login.getAttribute("href")}">${login.innerHTML}</a>` : ""}
      </div>`;
    nav.after(panel);
    menuBtn.setAttribute("aria-controls", panel.id);
    menuBtn.setAttribute("aria-expanded", "false");
    const icon = menuBtn.querySelector("use");

    const toggle = (open) => {
      panel.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      icon?.setAttribute("href", open ? "#i-close" : "#i-menu");
      document.body.classList.toggle("has-mnav", open);
      if (open) panel.querySelector("a")?.focus();
    };
    menuBtn.addEventListener("click", () => toggle(panel.hidden));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) {
        toggle(false);
        menuBtn.focus();
      }
    });
    panel.addEventListener("click", (e) => {
      if (e.target.closest("a")) toggle(false);
    });
    matchMedia("(min-width: 1081px)").addEventListener("change", (e) => {
      if (e.matches) toggle(false);
    });
  }

  const links = () => document.querySelectorAll(".nav__links a, .mnav__links a");
  window.markNav = (
    tipo = new URLSearchParams(location.search).get("tipo") || "",
    cat = new URLSearchParams(location.search).get("cat") || ""
  ) => {
    const activeCat = page === "index" ? cat : pageCat[page] || "";
    links().forEach((a) => {
      const url = new URL(a.getAttribute("href"), location.href);
      const target = slug(url.pathname);
      const linkCat = url.searchParams.get("cat") || "";
      const on =
        target === "resultados"
          ? page === "resultados" && tipo !== "" && url.searchParams.get("tipo") === tipo
          : target === "index" && linkCat
            ? blogPages.includes(page) && linkCat === activeCat
            : target === page && !linkCat;
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
  };
  window.markNav();
})();

// Enlaces externos: siempre nofollow
(() => {
  document.querySelectorAll('a[href^="http"]').forEach((a) => {
    try {
      if (new URL(a.href).origin === location.origin) return;
    } catch {
      return;
    }
    const rel = new Set((a.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    rel.add("nofollow");
    rel.add("noopener");
    rel.add("noreferrer");
    a.setAttribute("rel", [...rel].join(" "));
  });
})();
