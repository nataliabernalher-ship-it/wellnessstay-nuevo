// Página de resultados · datos de ejemplo
const U = (id) => `https://images.unsplash.com/photo-${id}?w=900&q=75&auto=format&fit=crop`;
const RETIROS = [
  { t: "Amanecer en el Mediterráneo", lugar: "Ibiza, España", region: "espana", tipo: "Yoga", dias: 5, fechas: "12–17 may", nota: 4.9, opiniones: 128, precio: 890, img: "../assets/card-4.png", alt: "Terraza con esterillas de yoga al amanecer frente al mar",
    desc: "Cinco días de yoga frente al mar en una casa blanca de Ibiza. Vinyasa al amanecer, cocina de huerto y atardeceres tranquilos en la terraza." },
  { t: "Yoga frente al mar Caribe", lugar: "Tulum, México", region: "centro", tipo: "Yoga", dias: 7, fechas: "3–10 jun", nota: 4.9, opiniones: 412, precio: 1350, img: "../assets/card-2.jpg", alt: "Grupo practicando la postura del árbol en una playa",
    desc: "Una semana entre la playa y la selva maya. Yoga al amanecer, baños en cenotes y tardes lentas junto al Caribe." },
  { t: "Silencio en el Valle Sagrado", lugar: "Valle Sagrado, Perú", region: "sur", tipo: "Meditación", dias: 7, fechas: "2–9 jun", nota: 4.8, opiniones: 86, precio: 1240, img: U("1506126613408-eca07ce68773"), alt: "Persona meditando en una terraza de madera al atardecer",
    desc: "Siete días de meditación en silencio en los Andes. Caminatas entre terrazas incas, comida sencilla y una ceremonia de cacao para cerrar." },
  { t: "Termas y calma en Sierra Nevada", lugar: "Granada, España", region: "espana", tipo: "Spa", dias: 3, fechas: "14–17 may", nota: 4.8, opiniones: 356, precio: 480, img: U("1600334089648-b0d9d3028eb2"), alt: "Piedras calientes sobre la espalda en un masaje",
    desc: "Un fin de semana largo para desconectar a los pies de Sierra Nevada. Circuito termal, masajes y cocina de temporada." },
  { t: "Bosque que respira", lugar: "Nosara, Costa Rica", region: "centro", tipo: "Naturaleza", dias: 6, fechas: "20–26 jun", nota: 4.9, opiniones: 64, precio: 1090, img: U("1447752875215-b2761acb3c5d"), alt: "Puente de madera entre la selva tropical",
    desc: "Seis días en la selva de Costa Rica. Baños de bosque, surf suave para principiantes y respiración consciente al caer la tarde." },
  { t: "Vitalidad en la montaña", lugar: "Sierra de Gredos, España", region: "espana", tipo: "Healthy Ageing", dias: 4, fechas: "29 may–2 jun", nota: 4.9, opiniones: 298, precio: 560, img: U("1602192509154-0b900ee1f851"), alt: "Mujer meditando sobre la hierba en la montaña",
    desc: "Cuatro días de montaña para cuidar cuerpo y mente. Caminatas conscientes, talleres de atención plena y escritura junto a la chimenea." },
  { t: "Reset detox junto al volcán", lugar: "Lanzarote, España", region: "espana", tipo: "Detox", dias: 4, fechas: "4–8 jul", nota: 4.7, opiniones: 102, precio: 720, img: U("1512621776951-a57141f2eefd"), alt: "Bol de verduras frescas y legumbres",
    desc: "Un reset de cuatro días entre volcanes. Zumos verdes, cocina viva y paseos por el malpaís para volver con energía." },
  { t: "El jardín del silencio", lugar: "Ubud, Bali", region: "asia", tipo: "Meditación", dias: 8, fechas: "10–18 jul", nota: 4.7, opiniones: 241, precio: 1490, img: "../assets/card-3.jpg", alt: "Jardín tropical con un cenador de madera",
    desc: "Ocho días de calma en un jardín tropical de Bali. Meditación al amanecer, clases de respiración y baños de sonido." },
  { t: "La laguna de los siete colores", lugar: "Bacalar, México", region: "centro", tipo: "Healthy Ageing", dias: 5, fechas: "15–20 jul", nota: 4.8, opiniones: 57, precio: 960, img: "../assets/card-1.jpg", alt: "Superficie del mar en calma en tonos turquesa",
    desc: "Cinco días junto a una laguna de aguas turquesa. Kayak al amanecer, baños tranquilos y meditación guiada al anochecer." },
  { t: "Noches de estrellas en Atacama", lugar: "San Pedro de Atacama, Chile", region: "sur", tipo: "Naturaleza", dias: 5, fechas: "1–6 ago", nota: 4.8, opiniones: 207, precio: 980, img: U("1519681393784-d120267933ba"), alt: "Cielo estrellado sobre montañas nevadas",
    desc: "Cinco días en el desierto más seco del mundo. Paseos por el salar, tardes de lectura y noches mirando las estrellas." },
];

const $ = (s) => document.querySelector(s);
const list = $("[data-list]");
const count = $("[data-count]");
const empty = $("[data-empty]");
const form = $("[data-filter-form]");
const sort = $("[data-sort]");
const chips = [...document.querySelectorAll("[data-chips] .chip")];
const typeSelect = $("[data-type-select]");
const title = $("[data-title]");
const fmt = (n) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n) + " €";
const nota = (n) => n.toFixed(1).replace(".", ",");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const saved = new Set();
let tipo = "";

const titles = { "": "Todos los retiros", Yoga: "Retiros de yoga", "Meditación": "Retiros de meditación", Detox: "Retiros detox", Naturaleza: "Retiros de naturaleza", Spa: "Retiros de spa", "Healthy Ageing": "Retiros de healthy ageing" };

function card(r) {
  const on = saved.has(r.t);
  return `<li class="rec">
    <a href="retiro.html" class="rec__link">
      <div class="rec__media"><img src="${r.img}" alt="${esc(r.alt)}" loading="lazy"></div>
      <div class="rec__body">
        <p class="rec__place"><svg class="ic"><use href="#i-pin"/></svg>${esc(r.lugar)} · ${r.tipo}</p>
        <h3>${esc(r.t)}</h3>
        <p class="rec__meta"><span><svg class="ic"><use href="#i-clock"/></svg>${r.dias} días</span><span><svg class="ic"><use href="#i-cal"/></svg>${r.fechas}</span></p>
        <p class="rec__desc">${esc(r.desc)}</p>
        <div class="rec__foot">
          <span class="rating"><svg class="ic ic--fill"><use href="#i-star"/></svg>${nota(r.nota)} <span>(${r.opiniones})</span></span>
          <span class="rec__foot-price"><span class="price">desde <strong>${fmt(r.precio)}</strong></span><span class="rec__cta">Ver retiro<svg class="ic"><use href="#i-arrow"/></svg></span></span>
        </div>
      </div>
    </a>
    <button class="fav" type="button" aria-label="Guardar ${esc(r.t)}" aria-pressed="${on}"><svg class="ic"><use href="#i-heart"/></svg></button>
  </li>`;
}

function render() {
  const fd = new FormData(form);
  const regions = fd.getAll("region");
  const durs = fd.getAll("dur");
  const max = Number(fd.get("precio")) || Infinity;
  const min = Number(fd.get("nota")) || 0;
  const durOf = (d) => (d <= 3 ? "corto" : d <= 6 ? "medio" : "largo");
  let items = RETIROS.filter((r) =>
    (!tipo || r.tipo === tipo) &&
    (!regions.length || regions.includes(r.region)) &&
    (!durs.length || durs.includes(durOf(r.dias))) &&
    r.precio <= max && r.nota >= min);
  const s = sort.value;
  if (s === "precio-asc") items.sort((a, b) => a.precio - b.precio);
  if (s === "precio-desc") items.sort((a, b) => b.precio - a.precio);
  if (s === "nota") items.sort((a, b) => b.nota - a.nota || b.opiniones - a.opiniones);
  if (s === "dias") items.sort((a, b) => a.dias - b.dias);
  list.innerHTML = items.map(card).join("");
  count.textContent = items.length === 1 ? "1 retiro" : `${items.length} retiros`;
  $("[data-filters-apply]").textContent = items.length ? `Ver ${count.textContent}` : "Sin resultados";
  empty.hidden = items.length > 0;
  list.hidden = items.length === 0;
  title.textContent = titles[tipo] ?? "Todos los retiros";
  document.title = `WellnessStay · ${title.textContent}`;
}

function setTipo(v) {
  tipo = v;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.type === v)));
  typeSelect.value = v;
  window.markNav?.(v);
  render();
}

chips.forEach((c) => c.addEventListener("click", () => setTipo(c.dataset.type)));
form.addEventListener("change", render);
form.addEventListener("reset", () => setTimeout(render));
sort.addEventListener("change", render);
$("[data-clear]").addEventListener("click", () => { form.reset(); setTipo(""); });
$("[data-search]").addEventListener("submit", (e) => { e.preventDefault(); setTipo(typeSelect.value); });

list.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav");
  if (!btn) return;
  const name = btn.getAttribute("aria-label").replace("Guardar ", "");
  const on = !saved.has(name);
  on ? saved.add(name) : saved.delete(name);
  btn.setAttribute("aria-pressed", String(on));
});

// Filtros a pantalla completa en móvil
const panel = $("[data-filters]");
const openBtn = $("[data-filters-open]");
const toggle = (on) => { panel.classList.toggle("is-open", on); openBtn.setAttribute("aria-expanded", String(on)); document.body.style.overflow = on ? "hidden" : ""; };
openBtn.addEventListener("click", () => toggle(true));
$("[data-filters-close]").addEventListener("click", () => toggle(false));
$("[data-filters-apply]").addEventListener("click", () => toggle(false));

// Barra de navegación
const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Tipo recibido desde la home (?tipo=Yoga)
const q = new URLSearchParams(location.search).get("tipo") || "";
setTipo(Object.prototype.hasOwnProperty.call(titles, q) ? q : "");
