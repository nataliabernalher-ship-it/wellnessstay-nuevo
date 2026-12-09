// GA4 + Consent Mode v2 (básico) + aviso de cookies.
// Solo en www.wellness-stay.com. gtag se carga tras aceptar analítica.
(() => {
  const ID_GA = "G-5B9LWBHXHC";
  const CLAVE = "wellnessstay-consent";
  const PROD_HOST = "www.wellness-stay.com";

  if (location.hostname !== PROD_HOST) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  // Defaults antes de cualquier etiqueta de medición (Consent Mode v2 básico).
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
    security_storage: "granted",
    wait_for_update: 500,
  });
  window.gtag("set", "ads_data_redaction", true);

  const disableKey = `ga-disable-${ID_GA}`;

  const leer = () => {
    try {
      const bruto = localStorage.getItem(CLAVE);
      if (!bruto) return null;
      const datos = JSON.parse(bruto);
      if (datos.version !== 1 || typeof datos.analisis !== "boolean") return null;
      return datos;
    } catch {
      return null;
    }
  };

  let analiticaCargada = false;

  const cargarAnalitica = () => {
    if (analiticaCargada || document.querySelector("script[data-analitica]")) {
      analiticaCargada = true;
      return;
    }
    analiticaCargada = true;
    window[disableKey] = false;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_GA}`;
    script.dataset.analitica = "ga4";
    document.head.appendChild(script);

    // Un solo page_view automático por carga de página (sin evento page_view extra).
    window.gtag("js", new Date());
    window.gtag("config", ID_GA, {
      anonymize_ip: true,
      send_page_view: true,
      page_location: `${location.origin}${location.pathname}`,
      page_path: location.pathname,
    });
  };

  const aplicar = (datos) => {
    window.gtag("consent", "update", {
      analytics_storage: datos.analisis ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    if (datos.analisis) {
      window[disableKey] = false;
      cargarAnalitica();
      return;
    }

    // Revocar en la misma sesión: Consent Mode + corte de hits de GA4.
    window[disableKey] = true;
  };

  const esEnlacePolitica = (href) => {
    if (!href) return false;
    const valor = href.trim().toLowerCase();
    return valor !== "" && valor !== "#" && !valor.startsWith("javascript:");
  };

  const root = document.createElement("div");
  root.className = "cookies";
  root.id = "aviso-cookies";
  root.hidden = true;
  root.innerHTML = `
    <div class="cookies__panel" role="dialog" aria-modal="false" aria-labelledby="cookies-titulo" aria-describedby="cookies-texto">
      <div class="cookies__aviso">
        <h2 id="cookies-titulo">Cookies</h2>
        <p id="cookies-texto">Usamos cookies propias y de terceros para analizar el uso del sitio y mejorar tu experiencia. Las técnicas son necesarias; las de analítica solo se activan si las aceptas.</p>
        <p class="cookies__politica"><a href="#">Política de cookies</a></p>
        <div class="cookies__acciones">
          <button type="button" class="btn btn--primary" data-accion="aceptar">Aceptar</button>
          <button type="button" class="btn btn--ghost" data-accion="rechazar">Rechazar</button>
          <button type="button" class="cookies__link" data-accion="configurar">Configurar</button>
        </div>
      </div>
      <div class="cookies__config" hidden>
        <fieldset>
          <legend>Preferencias de cookies</legend>
          <div class="cookies__opcion">
            <label><input type="checkbox" checked disabled> Técnicas</label>
            <p>Necesarias para el funcionamiento básico del sitio.</p>
          </div>
          <div class="cookies__opcion">
            <label for="cookies-analisis"><input id="cookies-analisis" type="checkbox"> Analítica</label>
            <p>Nos ayudan a entender cómo se usa el sitio para mejorarlo.</p>
          </div>
        </fieldset>
        <div class="cookies__acciones">
          <button type="button" class="btn btn--primary" data-accion="guardar">Guardar</button>
          <button type="button" class="btn btn--ghost" data-accion="cerrar">Cerrar</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(root);

  const panelAviso = root.querySelector(".cookies__aviso");
  const panelConfig = root.querySelector(".cookies__config");
  const analisis = root.querySelector("#cookies-analisis");
  const enlacePoliticaBanner = root.querySelector(".cookies__politica a");

  const guardar = (valorAnalisis) => {
    const datos = { version: 1, analisis: valorAnalisis };
    localStorage.setItem(CLAVE, JSON.stringify(datos));
    aplicar(datos);
    root.hidden = true;
    panelConfig.hidden = true;
    panelAviso.hidden = false;
  };

  let focoPreferencias = null;

  const abrir = (modo, origen) => {
    const actual = leer();
    analisis.checked = actual?.analisis ?? false;
    panelAviso.hidden = modo === "configurar";
    panelConfig.hidden = modo !== "configurar";
    root.hidden = false;
    root.dataset.origen = origen ? "footer" : "";
    focoPreferencias = origen || null;
    const destino =
      modo === "configurar"
        ? panelConfig.querySelector("input:not([disabled])")
        : root.querySelector("[data-accion]");
    destino?.focus();
  };

  const footerCookies = [...document.querySelectorAll(".footer__bottom a")].find(
    (a) => a.textContent.trim().toLowerCase() === "cookies"
  );

  const insertarPreferencias = (despuesDe) => {
    if (document.querySelector("[data-abrir-cookies]")) return document.querySelector("[data-abrir-cookies]");
    const sep = document.createTextNode(" · ");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "footer__cookies-prefs";
    btn.dataset.abrirCookies = "";
    btn.textContent = "Preferencias de cookies";
    despuesDe.after(sep);
    sep.after(btn);
    return btn;
  };

  let botonPreferencias = null;
  if (footerCookies) {
    const href = footerCookies.getAttribute("href") || "";
    if (esEnlacePolitica(href)) {
      if (enlacePoliticaBanner) enlacePoliticaBanner.href = footerCookies.href;
      botonPreferencias = insertarPreferencias(footerCookies);
    } else {
      botonPreferencias = footerCookies;
      footerCookies.addEventListener("click", (e) => {
        e.preventDefault();
        abrir("configurar", footerCookies);
      });
    }
  }

  botonPreferencias?.addEventListener("click", (e) => {
    if (botonPreferencias === footerCookies) return;
    e.preventDefault();
    abrir("configurar", botonPreferencias);
  });

  const actual = leer();
  if (actual) aplicar(actual);
  else root.hidden = false;

  root.addEventListener("click", (evento) => {
    const accion = evento.target.closest("[data-accion]")?.dataset.accion;
    if (!accion) return;
    if (accion === "aceptar") guardar(true);
    if (accion === "rechazar") guardar(false);
    if (accion === "guardar") {
      guardar(analisis.checked);
      if (root.dataset.origen === "footer") (focoPreferencias || botonPreferencias)?.focus();
    }
    if (accion === "configurar") abrir("configurar");
    if (accion === "cerrar") {
      if (leer()) {
        root.hidden = true;
        if (root.dataset.origen === "footer") (focoPreferencias || botonPreferencias)?.focus();
      } else {
        abrir("aviso");
      }
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape" || root.hidden) return;
    if (!panelConfig.hidden && leer()) {
      root.hidden = true;
      (focoPreferencias || botonPreferencias)?.focus();
    } else if (!panelConfig.hidden) {
      abrir("aviso");
    }
  });
})();
