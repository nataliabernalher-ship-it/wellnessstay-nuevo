// Entrada del blog
const $ = (s) => document.querySelector(s);
const share = $("[data-share]");
share.addEventListener("click", async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else { await navigator.clipboard.writeText(location.href); share.querySelector("span").textContent = "Enlace copiado"; }
  } catch {}
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
