// Interacciones de la propuesta 1
const nav = document.querySelector("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Carrusel de recomendados
const rail = document.querySelector("[data-rail]");
document.querySelectorAll("[data-scroll]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = rail.querySelector(".card");
    const step = card ? card.getBoundingClientRect().width + 24 : 300;
    rail.scrollBy({ left: step * Number(btn.dataset.scroll), behavior: "smooth" });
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
  document.querySelector("#recomendados").scrollIntoView({ behavior: "smooth" });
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
