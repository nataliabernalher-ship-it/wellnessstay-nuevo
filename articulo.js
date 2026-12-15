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

document.querySelectorAll("[data-carousel]").forEach((root) => {
  const track = root.querySelector(".carousel__track");
  const slides = [...root.querySelectorAll(".carousel__slide")];
  if (!track || slides.length < 2) return;

  let index = 0;
  const dots = root.querySelector(".carousel__dots");
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel__dot";
    dot.setAttribute("aria-label", `Foto ${i + 1}`);
    if (i === 0) dot.setAttribute("aria-current", "true");
    dot.addEventListener("click", () => go(i));
    dots?.appendChild(dot);
  });

  const go = (next) => {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots?.querySelectorAll(".carousel__dot").forEach((d, i) => {
      if (i === index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  };

  root.querySelector("[data-carousel-prev]")?.addEventListener("click", () => go(index - 1));
  root.querySelector("[data-carousel-next]")?.addEventListener("click", () => go(index + 1));

  let startX = 0;
  track.addEventListener("pointerdown", (e) => { startX = e.clientX; track.setPointerCapture(e.pointerId); }, { passive: true });
  track.addEventListener("pointerup", (e) => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });
});
