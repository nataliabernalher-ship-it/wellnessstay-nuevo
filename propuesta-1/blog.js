// Blog · filtro por tema y newsletter (prototipo)
const $ = (s) => document.querySelector(s);
const chips = [...document.querySelectorAll("[data-b-chips] .chip")];
const posts = [...document.querySelectorAll("[data-b-grid] li")];
chips.forEach((c) => c.addEventListener("click", () => {
  chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
  posts.forEach((p) => { p.hidden = !!c.dataset.cat && p.dataset.cat !== c.dataset.cat; });
}));

const news = $("[data-news]");
const msg = $("#news-msg");
news.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = news.email.checkValidity() && news.email.value.trim();
  news.classList.toggle("is-error", !ok);
  msg.className = "news__msg " + (ok ? "is-ok" : "is-error");
  msg.textContent = ok ? "¡Listo! Te escribiremos el mes que viene." : "Escribe un correo válido, por ejemplo nombre@correo.com.";
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
