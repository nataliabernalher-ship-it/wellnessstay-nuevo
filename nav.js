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
    ["", "Inicio", "/"],
    ["hoteles", "Hoteles wellness", "/hoteles-wellness"],
    ["spa", "Spa y Balnearios", "/spa-y-balnearios"],
    ["yoga", "Retiros de yoga", "/retiros-de-yoga"],
    ["nutricion", "Retiros detox", "/retiros-detox"],
  ].map(([cat, label, href]) => ({ href, cat, label }));
  const pageCat = {
    index: "",
    "hoteles-wellness": "hoteles",
    "spa-y-balnearios": "spa",
    "retiros-de-yoga": "yoga",
    "retiros-detox": "nutricion",
    "los-mejores-balnearios-en-espana": "spa",
    "mejores-spa-espana": "spa",
    "diferencia-balneario-spa-talasoterapia": "spa",
    "que-es-wellness-beneficios-tratamientos": "hoteles",
    "hoteles-spa-sierra-madrid": "spa",
    "retiros-yoga-cerca-barcelona": "yoga",
    "retiros-yoga-cerca-madrid": "yoga",
    "los-5-mejores-retiros-detox-en-espana": "nutricion",
    "que-es-un-retiro-ayurvedico-y-que-incluye": "nutricion",
    "mejores-hoteles-wellness-de-espana": "hoteles",
    "mejores-hoteles-adelgazamiento-espana": "hoteles",
  };

  // Categorías en la franja inferior (y menú móvil en ≤1080px)
  const linksNav = nav?.querySelector(".nav__links");
  if (linksNav && !linksNav.querySelector("a")) {
    linksNav.innerHTML = blogCats
      .map(({ href, label, cat }) => `<a href="${href}" data-cat="${cat}">${label}</a>`)
      .join("");
  }

  // Menú móvil: se construye a partir de las categorías
  let panel;
  if (nav && menuBtn) {
    const defs = document.querySelector("svg defs");
    if (defs && !document.getElementById("i-close")) {
      defs.insertAdjacentHTML("beforeend", '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>');
    }
    panel = document.createElement("div");
    panel.className = "mnav";
    panel.id = "menu-movil";
    panel.hidden = true;
    panel.innerHTML = `
      <nav class="mnav__links" aria-label="Categorías">
        ${[...nav.querySelectorAll(".nav__links a")].map((a) => `<a href="${a.getAttribute("href")}" data-cat="${a.dataset.cat || ""}">${a.textContent}</a>`).join("")}
      </nav>`;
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
    const activeCat = pageCat[page] || (page === "index" ? cat : "");
    links().forEach((a) => {
      const url = new URL(a.getAttribute("href"), location.href);
      const target = slug(url.pathname);
      const linkCat = a.dataset.cat || url.searchParams.get("cat") || "";
      const on =
        target === "index"
          ? page === "index"
          : target === "resultados"
            ? page === "resultados" && tipo !== "" && url.searchParams.get("tipo") === tipo
            : Boolean(linkCat && activeCat && linkCat === activeCat);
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

// Buscador del magazine
(() => {
  if (!document.querySelector("[data-nav]")) return;
  if (document.querySelector("script[src='/search.js'], script[src$='search.js']")) return;
  const script = document.createElement("script");
  script.src = "/search.js";
  document.head.appendChild(script);
})();
