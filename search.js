// Buscador del magazine: índice local + panel bajo la navegación
(() => {
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;

  const catalog = [
    {
      href: "/que-es-wellness-beneficios-tratamientos",
      title: "¿Qué es Wellness? Beneficios y tratamientos esenciales",
      excerpt: "Qué significa wellness, qué beneficios aporta y qué tratamientos y prácticas ayudan a cuidar el bienestar físico y mental.",
      cat: "Hoteles wellness",
      image: "/assets/blog/que-es-wellness-beneficios-tratamientos/cover.webp",
      terms: "wellness bienestar aromaterapia masajes yoga meditación spa baños termales turismo wellness",
    },
    {
      href: "/hoteles-spa-sierra-madrid",
      title: "Los 5 mejores hoteles con spa en la Sierra de Madrid",
      excerpt: "Qué incluye cada circuito, cuánto cuesta el acceso y qué plan combinar con la estancia.",
      cat: "Spa y balnearios",
      image: "/assets/blog/hoteles-spa-sierra-madrid/cover.webp",
      terms: "Hotel Hita Navacerrada Box Art Hotel La Torre Collado Mediano Los Cinco Enebros Robledo de Chavela Hacienda Los Robles CicloLodge Lozoya",
    },
    {
      href: "/mejores-hoteles-wellness-de-espana",
      title: "Los 7 mejores hoteles wellness en España",
      excerpt: "SHA, Shanti-Som, Teranka, Six Senses, Camiral, ZEM y Fontsanta: servicios, entorno y precios orientativos.",
      cat: "Hoteles wellness",
      image: "/assets/blog/mejores-hoteles-wellness-de-espana/cover.webp",
      terms: "SHA Wellness Clinic Shanti-Som Teranka Formentera Six Senses Ibiza Camiral ZEM Altea Fontsanta",
    },
    {
      href: "/mejores-hoteles-adelgazamiento-espana",
      title: "Los 8 mejores hoteles de adelgazamiento de España",
      excerpt: "Programas con dieta, ejercicio y tratamientos, desde Alicante hasta Asturias.",
      cat: "Hoteles wellness",
      image: "/assets/blog/mejores-hoteles-adelgazamiento-espana/cover.webp",
      terms: "SHA Paracuellos de Jiloca Archena Termes Victoria Blancafort La Garriga Castilla Termal Olmedo Buchinger Marbella Caldas Villa Termal",
    },
    {
      href: "/mejores-spa-espana",
      title: "Los 5 mejores hoteles spas de España para una escapada en pareja",
      excerpt: "Hoteles donde el spa es el centro de la estancia: circuitos, tratamientos y entornos para desconectar.",
      cat: "Spa y balnearios",
      image: "/assets/blog/mejores-spa-espana/abadia-retuerta.jpg",
      terms: "Abadía Retuerta Marbella Club Finca Cortesín La Garriga de Castelladral Vallivana Morella",
    },
    {
      href: "/los-mejores-balnearios-en-espana",
      title: "Los 7 mejores balnearios de España para una escapada en pareja",
      excerpt: "Aguas termales, montaña y pueblos con historia: una selección de balnearios para una escapada a dos.",
      cat: "Spa y balnearios",
      image: "/assets/blog/los-mejores-balnearios-en-espana/panticosa.jpg",
      terms: "Archena Mondariz Panticosa Caldes de Boí Lanjarón Las Caldas Vichy Catalan",
    },
    {
      href: "/diferencia-balneario-spa-talasoterapia",
      title: "¿Cuál es la diferencia entre balneario, spa y talasoterapia?",
      excerpt: "Tipo de agua, finalidad y estructura del centro: las claves para elegir entre balneario, spa y talasoterapia.",
      cat: "Spa y balnearios",
      image: "/assets/blog/diferencia-balneario-spa-talasoterapia/cover.jpg",
      terms: "hidroterapia agua de mar termal",
    },
    {
      href: "/retiros-yoga-cerca-barcelona",
      title: "Los 4 mejores retiros de yoga cerca de Barcelona para un fin de semana",
      excerpt: "Can Mussol, Yulia Yogi, Alaya y Arima Yoga: propuestas a poco más de una hora de la ciudad.",
      cat: "Yoga y meditación",
      image: "/assets/blog/retiros-yoga-cerca-barcelona/canet-de-fals.jpg",
      terms: "LUCE Can Mussol Canet de Fals Yulia Yogi Castellnou de Bages Alaya Torrelles de Foix Arima Yoga Penedès",
    },
    {
      href: "/retiros-yoga-cerca-madrid",
      title: "Los mejores retiros de yoga cerca de Madrid para principiantes",
      excerpt: "Programas cerca de la capital, en Guadarrama y alrededores, con duración y precios publicados.",
      cat: "Yoga y meditación",
      image: "/assets/blog/retiros-yoga-cerca-madrid/cover.jpg",
      terms: "Club YogaSierra Cercedilla Shama Retreats Manzanares el Real Sivananda Los Molinos Piedralaves Villa Artemisa El Casar",
    },
    {
      href: "/los-5-mejores-retiros-detox-en-espana",
      title: "Los 5 mejores retiros detox en España para renovar tu cuerpo y mente",
      excerpt: "Programas de depuración con alimentación limpia, descanso y entornos naturales.",
      cat: "Nutrición y detox",
      image: "/assets/blog/los-5-mejores-retiros-detox-en-espana/cover.jpg",
      terms: "Playa de la Joya Granada Cal Reiet Mallorca Tordera El Vendrell Abadía Retuerta",
    },
    {
      href: "/que-es-un-retiro-ayurvedico-y-que-incluye",
      title: "¿Qué es un retiro ayurvédico y qué incluye? Guía práctica",
      excerpt: "Terapias, masajes ayurvédicos y dietas: cómo elegir y qué esperar.",
      cat: "Nutrición y detox",
      image: "/assets/blog/que-es-un-retiro-ayurvedico-y-que-incluye/retiro.jpg",
      terms: "ayurveda masaje dieta",
    },
    {
      href: "/hoteles-wellness",
      title: "Hoteles wellness",
      excerpt: "Guías de hoteles wellness y escapadas de bienestar en España.",
      cat: "Categoría",
      image: "/assets/blog/mejores-hoteles-wellness-de-espana/cover.webp",
      terms: "categoria hoteles",
    },
    {
      href: "/spa-y-balnearios",
      title: "Spa y Balnearios",
      excerpt: "Guías de spas y balnearios en España: diferencias, hoteles con spa y escapadas termales.",
      cat: "Categoría",
      image: "/assets/pilares/spa-y-balnearios.jpg",
      terms: "categoria spa balneario talasoterapia",
    },
    {
      href: "/retiros-de-yoga",
      title: "Retiros de yoga",
      excerpt: "Guías de retiros de yoga cerca de Madrid y Barcelona para principiantes.",
      cat: "Categoría",
      image: "/assets/pilares/retiros-de-yoga.jpg",
      terms: "categoria yoga meditacion",
    },
    {
      href: "/retiros-detox",
      title: "Retiros detox",
      excerpt: "Guías de retiros detox y programas de depuración en España.",
      cat: "Categoría",
      image: "/assets/blog/los-5-mejores-retiros-detox-en-espana/cover.jpg",
      terms: "categoria detox nutricion",
    },
    {
      href: "/quienes",
      title: "Quiénes somos",
      excerpt: "Wellness Stay es una guía de escapadas de bienestar en España.",
      cat: "Wellness Stay",
      image: "/assets/logo.png",
      terms: "sobre nosotros lucia romero",
    },
    {
      href: "/contacto",
      title: "Contacto",
      excerpt: "Escríbenos si quieres proponer un tema o colaborar con Wellness Stay.",
      cat: "Wellness Stay",
      image: "/assets/logo.png",
      terms: "escribir colaborar",
    },
  ];

  const fold = (value) =>
    String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "");

  const docs = catalog.map((item) => ({
    ...item,
    haystack: fold([item.title, item.excerpt, item.cat, item.terms].join(" ")),
    titleFold: fold(item.title),
  }));

  const hasToken = (text, token) => {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const end = token.length <= 3 ? "(?:[^a-z0-9]|$)" : "";
    return new RegExp(`(?:^|[^a-z0-9])${escaped}${end}`).test(text);
  };

  const searchItems = (query) => {
    const tokens = fold(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return docs.filter((item) => item.cat !== "Wellness Stay").slice(0, 6);
    return docs
      .map((item) => {
        if (!tokens.every((token) => hasToken(item.haystack, token))) return null;
        let score = 0;
        tokens.forEach((token) => {
          if (hasToken(item.titleFold, token)) score += 4;
          else if (hasToken(fold(item.cat), token)) score += 2;
          else score += 1;
        });
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((row) => row.item);
  };

  const ensureIcons = () => {
    const defs = document.querySelector("svg defs");
    if (!defs) return;
    if (!document.getElementById("i-search")) {
      defs.insertAdjacentHTML(
        "beforeend",
        '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></symbol>'
      );
    }
    if (!document.getElementById("i-close")) {
      defs.insertAdjacentHTML("beforeend", '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>');
    }
  };

  ensureIcons();

  const topInner = nav.querySelector(".nav__top-inner");
  const linksNav = nav.querySelector(".nav__links");
  if (!topInner || !linksNav || nav.querySelector(".nav__search")) return;

  const searchBtn = document.createElement("button");
  searchBtn.className = "icon-btn nav__search";
  searchBtn.type = "button";
  searchBtn.setAttribute("aria-label", "Buscar");
  searchBtn.setAttribute("aria-expanded", "false");
  searchBtn.setAttribute("aria-controls", "nav-search");
  searchBtn.innerHTML = '<svg class="ic"><use href="#i-search"/></svg>';

  const mobileNav = matchMedia("(max-width: 1080px)");
  const placeSearch = () => {
    if (mobileNav.matches) topInner.append(searchBtn);
    else linksNav.append(searchBtn);
  };
  placeSearch();
  mobileNav.addEventListener("change", placeSearch);

  const panel = document.createElement("div");
  panel.className = "nav-search";
  panel.id = "nav-search";
  panel.hidden = true;
  panel.innerHTML = `
    <div class="wrap nav-search__inner">
      <form class="nav-search__form" role="search" action="/" method="get">
        <label class="nav-search__field">
          <span class="sr-only">Buscar en el magazine</span>
          <svg class="ic" aria-hidden="true"><use href="#i-search"/></svg>
          <input id="nav-search-q" type="search" name="q" placeholder="Busca artículos, destinos o temas" autocomplete="off" enterkeyhint="search">
        </label>
        <button class="icon-btn nav-search__close" type="button" aria-label="Cerrar búsqueda">
          <svg class="ic"><use href="#i-close"/></svg>
        </button>
      </form>
      <p class="nav-search__hint" data-search-status></p>
      <ul class="nav-search__results" data-search-results></ul>
    </div>`;
  nav.after(panel);

  const input = panel.querySelector("#nav-search-q");
  const resultsEl = panel.querySelector("[data-search-results]");
  const statusEl = panel.querySelector("[data-search-status]");
  const closeBtn = panel.querySelector(".nav-search__close");
  const form = panel.querySelector("form");

  const placePanel = () => {
    panel.style.top = `${Math.round(nav.getBoundingClientRect().bottom)}px`;
  };

  const render = (query) => {
    const q = query.trim();
    const hits = searchItems(q);
    if (!q) {
      statusEl.textContent = "Sugerencias";
    } else if (!hits.length) {
      statusEl.textContent = `No hay resultados para «${q}».`;
    } else {
      statusEl.textContent = hits.length === 1 ? "1 resultado" : `${hits.length} resultados`;
    }
    resultsEl.innerHTML = hits
      .map(
        (item) => `
        <li>
          <a class="nav-search__hit" href="${item.href}">
            <img src="${item.image}" alt="" width="72" height="72" loading="lazy">
            <span>
              <strong>${item.title}</strong>
              <em>${item.cat}</em>
              <span>${item.excerpt}</span>
            </span>
          </a>
        </li>`
      )
      .join("");
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    searchBtn.setAttribute("aria-expanded", String(open));
    searchBtn.setAttribute("aria-label", open ? "Cerrar búsqueda" : "Buscar");
    document.body.classList.toggle("has-search", open);
    if (open) {
      const menuBtn = document.querySelector(".nav__menu");
      if (menuBtn?.getAttribute("aria-expanded") === "true") menuBtn.click();
      placePanel();
      render(input.value);
      input.focus();
    } else {
      searchBtn.focus();
    }
  };

  searchBtn.addEventListener("click", () => setOpen(panel.hidden));
  closeBtn.addEventListener("click", () => setOpen(false));
  input.addEventListener("input", () => render(input.value));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const first = resultsEl.querySelector("a");
    if (first) location.href = first.getAttribute("href");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      e.preventDefault();
      setOpen(false);
    }
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      setOpen(panel.hidden);
    }
  });
  document.addEventListener("click", (e) => {
    if (panel.hidden) return;
    if (panel.contains(e.target) || searchBtn.contains(e.target)) return;
    setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (!panel.hidden) placePanel();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (!panel.hidden) placePanel();
    },
    { passive: true }
  );

  const initial = new URLSearchParams(location.search).get("q");
  if (initial) {
    input.value = initial;
    setOpen(true);
  }
})();
