// Magazine · newsletter y filtro opcional de «Más lecturas» vía ?cat=
const $ = (s) => document.querySelector(s);
const stories = [...document.querySelectorAll(".m-story[data-cat]")];
const sideItems = [...document.querySelectorAll(".m-popular__list li[data-cat]")];

const applyCat = (cat) => {
  const filter = !!cat;
  stories.forEach((el) => {
    el.hidden = filter && el.dataset.cat !== cat;
  });
  sideItems.forEach((el) => {
    el.hidden = filter && el.dataset.cat !== cat;
  });
  window.markNav?.(undefined, cat || "");
};

const params = new URLSearchParams(location.search);
const initialCat = params.get("cat") || "";
if (initialCat) applyCat(initialCat);

const news = $("[data-news]");
const msg = $("#news-msg");
if (news && msg) {
  news.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = news.email.checkValidity() && news.email.value.trim();
    news.classList.toggle("is-error", !ok);
    msg.className = "m-news__msg " + (ok ? "is-ok" : "is-error");
    msg.textContent = ok
      ? "¡Listo! Te escribiremos el mes que viene."
      : "Escribe un correo válido, por ejemplo nombre@correo.com.";
  });
}

const nav = $("[data-nav]");
if (nav) {
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
