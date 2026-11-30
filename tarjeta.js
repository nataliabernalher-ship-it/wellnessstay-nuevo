// Tarjeta regalo · vista previa en vivo (prototipo, no cobra)
const $ = (s) => document.querySelector(s);
const fmt = (n) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n) + " €";
const form = $("[data-gift]");
const other = $("[data-other]");
const preview = $("[data-preview]");
const today = new Date().toISOString().slice(0, 10);
form.fecha.min = today;
form.fecha.value = today;
const longDate = (v) => new Date(v + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

function amount() {
  const v = form.importe.value;
  if (v !== "otro") return Number(v);
  const n = Number(form.otro.value);
  return n >= 50 && n <= 2000 ? n : 0;
}

function update() {
  other.hidden = form.importe.value !== "otro";
  const a = amount();
  preview.className = `gift gift--${form.diseno.value}`;
  $("[data-p-amount]").textContent = a ? fmt(a) : "— €";
  $("[data-p-total]").textContent = a ? fmt(a) : "—";
  const para = form.para.value.trim();
  $("[data-p-to]").textContent = para ? `Para ${para}` : "Para alguien especial";
  const msg = form.msg.value.trim();
  $("[data-p-msg]").hidden = !msg;
  $("[data-p-msg]").textContent = msg ? `«${msg}»` : "";
  $("[data-p-date]").textContent = !form.fecha.value || form.fecha.value === today ? "Hoy, por correo" : longDate(form.fecha.value);
  $("[data-cta]").textContent = a ? `Comprar tarjeta · ${fmt(a)}` : "Comprar tarjeta";
}
form.addEventListener("input", update);
form.addEventListener("change", update);
update();

const clear = (e) => e.target.removeAttribute("aria-invalid");
form.addEventListener("input", clear);
form.addEventListener("change", clear);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  const bad = [...form.querySelectorAll("[required]")].filter((el) =>
    el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity());
  if (form.importe.value === "otro" && !amount()) bad.unshift(form.otro);
  bad.forEach((el) => el.setAttribute("aria-invalid", "true"));
  if (bad.length) {
    $("[data-error]").textContent = bad[0] === form.otro ? "Elige un importe entre 50 y 2.000 €."
      : bad.length === 1 && bad[0].name === "terms" ? "Acepta las condiciones para continuar." : "Revisa los campos marcados.";
    bad[0].focus();
    return;
  }
  $("[data-d-amount]").textContent = fmt(amount());
  $("[data-d-email]").textContent = form.email.value;
  $("[data-d-date]").textContent = longDate(form.fecha.value);
  $("[data-flow]").hidden = true;
  const done = $("[data-done]");
  done.hidden = false;
  done.focus();
  $("#crear").scrollIntoView({ block: "start" });
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
