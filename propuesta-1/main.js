// Interacciones de la propuesta 1
const nav = document.querySelector("[data-nav]");

// Barra de navegación: fondo blanco fijo, sombra al hacer scroll
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Carrusel de recomendados
const rail = document.querySelector("[data-rail]");
document.querySelectorAll("[data-scroll]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = rail.querySelector(".rec");
    const step = card ? card.getBoundingClientRect().width + 24 : 300;
    rail.scrollBy({ left: step * Number(btn.dataset.scroll), behavior: "smooth" });
  });
});

// Más reservados: el panel activo se abre como una marea
const tide = document.querySelectorAll("[data-tide] .tide__item");
const openTide = (item) => tide.forEach((t) => t.classList.toggle("is-open", t === item));
tide.forEach((item) => {
  const link = item.querySelector("a");
  item.addEventListener("mouseenter", () => openTide(item));
  link.addEventListener("focus", () => openTide(item));
  // En pantallas táctiles, el primer toque abre el panel y el segundo navega
  link.addEventListener("click", (e) => {
    if (!item.classList.contains("is-open")) {
      e.preventDefault();
      openTide(item);
    }
  });
});

// Guardar retiros
document.querySelectorAll(".fav").forEach((btn) => {
  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(on));
  });
});

// Buscador (demo)
const search = document.querySelector("[data-search]");
search.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = search.querySelector("[name=tipo]").value;
  const map = { "Todos los tipos": "", "Retiros de naturaleza": "Naturaleza" };
  const tipo = t in map ? map[t] : t;
  location.href = "resultados.html" + (tipo ? "?tipo=" + encodeURIComponent(tipo) : "");
});

// Newsletter
const news = document.querySelector("[data-news]");
const msg = news.querySelector(".news__msg");
const original = msg.innerHTML;
news.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = news.querySelector("input");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  news.classList.toggle("is-error", !ok);
  msg.classList.toggle("is-error", !ok);
  msg.classList.toggle("is-ok", ok);
  input.setAttribute("aria-invalid", String(!ok));
  msg.textContent = ok
    ? "¡Listo! Te hemos enviado un correo para confirmar tu suscripción."
    : "Revisa el correo: falta algo. Por ejemplo, nombre@correo.com";
  if (ok) input.value = "";
});
news.querySelector("input").addEventListener("input", () => {
  if (!news.classList.contains("is-error")) return;
  news.classList.remove("is-error");
  msg.classList.remove("is-error");
  msg.innerHTML = original;
});

// Vídeo del hero: pausa manual y respeta "reducir movimiento"
const heroVideo = document.querySelector("[data-hero-video]");
const heroPlay = document.querySelector("[data-hero-play]");
if (heroVideo && heroPlay) {
  const setState = (paused) => {
    heroPlay.setAttribute("aria-pressed", String(paused));
    heroPlay.setAttribute("aria-label", paused ? "Reproducir vídeo" : "Pausar vídeo");
    heroPlay.firstElementChild.textContent = paused ? "▶" : "❚❚";
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { heroVideo.removeAttribute("autoplay"); heroVideo.pause(); setState(true); }
  heroPlay.addEventListener("click", () => { heroVideo.paused ? heroVideo.play() : heroVideo.pause(); setState(heroVideo.paused); });
  // Alterna los vídeos de data-videos al terminar cada uno
  const clips = (heroVideo.dataset.videos || "").split(" ").filter(Boolean);
  let clip = 0;
  heroVideo.addEventListener("ended", () => {
    if (clips.length < 2) { heroVideo.play(); return; }
    clip = (clip + 1) % clips.length;
    heroVideo.src = clips[clip];
    heroVideo.play();
  });
}
