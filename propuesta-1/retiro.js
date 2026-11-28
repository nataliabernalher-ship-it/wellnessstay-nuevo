// Ficha del retiro
const $ = (s) => document.querySelector(s);
const BASE = 890;
const fmt = (n) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n) + " €";
let people = 2;

const form = $("[data-book]");
const fecha = $("[data-fecha]");
const hab = $("[data-hab]");
const out = $("[data-people]");
const minus = $('[data-step="-1"]');
const plus = $('[data-step="1"]');
const note = $("[data-note]");
const noteDefault = note.textContent;

function update() {
  const unit = BASE + Number(fecha.value) + Number(hab.value);
  const total = unit * people;
  out.textContent = people;
  minus.disabled = people <= 1;
  plus.disabled = people >= 6;
  $("[data-line]").textContent = `${fmt(unit)} × ${people} ${people === 1 ? "persona" : "personas"}`;
  $("[data-sub]").textContent = fmt(total);
  $("[data-total]").textContent = fmt(total);
  note.textContent = noteDefault;
}

document.querySelectorAll("[data-step]").forEach((b) =>
  b.addEventListener("click", () => { people = Math.min(6, Math.max(1, people + Number(b.dataset.step))); update(); })
);
fecha.addEventListener("change", update);
hab.addEventListener("change", update);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  location.href = `reserva.html?f=${fecha.selectedIndex}&h=${hab.selectedIndex}&p=${people}`;
});
update();

// Guardar y compartir
const save = $("[data-save]");
save.addEventListener("click", () => {
  const on = save.getAttribute("aria-pressed") !== "true";
  save.setAttribute("aria-pressed", String(on));
  save.querySelector("span").textContent = on ? "Guardado" : "Guardar";
});
$("[data-share]").addEventListener("click", async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else { await navigator.clipboard.writeText(location.href); $("[data-share]").lastChild.textContent = "Enlace copiado"; }
  } catch {}
});

// Barra de navegación
const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
