// Reserva · prototipo sin cobro real
const $ = (s) => document.querySelector(s);
const fmt = (n) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n) + " €";
const BASE = 890;
const FECHAS = [["12–17 may 2027", 0], ["9–14 jun 2027", 0], ["7–12 jul 2027", 60], ["4–9 ago 2027", 60]];
const HABS = [["Compartida (2 camas)", 0], ["Individual", 220], ["Doble con vistas al mar", 120]];
const q = new URLSearchParams(location.search);
const pick = (arr, k) => arr[Math.min(arr.length - 1, Math.max(0, Number(q.get(k)) || 0))];
const [fecha, fSup] = pick(FECHAS, "f");
const [hab, hSup] = pick(HABS, "h");
const pers = Math.min(6, Math.max(1, Number(q.get("p")) || 2));
const unit = BASE + fSup + hSup;
const total = unit * pers;
const senal = Math.round(total * 0.3);

$("[data-s-fecha]").textContent = fecha;
$("[data-s-hab]").textContent = hab;
$("[data-s-pers]").textContent = pers;
$("[data-s-line]").textContent = `${fmt(unit)} × ${pers} ${pers === 1 ? "persona" : "personas"}`;
$("[data-s-sub]").textContent = fmt(total);
$("[data-s-total]").textContent = fmt(total);
$("[data-plan-total]").textContent = fmt(total) + " hoy";
$("[data-plan-senal]").textContent = `${fmt(senal)} hoy y el resto 30 días antes`;

const form = $("[data-pay]");
const cta = $("[data-cta]");
function plan() {
  const now = form.plan.value === "senal" ? senal : total;
  $("[data-s-now]").textContent = fmt(now);
  cta.textContent = `Pagar ${fmt(now)}`;
}
form.addEventListener("change", plan);
plan();

const clear = (e) => e.target.removeAttribute("aria-invalid");
form.addEventListener("input", clear);
form.addEventListener("change", clear);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("[required]")].filter((el) =>
    el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity());
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  bad.forEach((el) => el.setAttribute("aria-invalid", "true"));
  if (bad.length) {
    $("[data-error]").textContent = bad.length === 1 && bad[0].name === "terms"
      ? "Acepta las condiciones para continuar." : "Revisa los campos marcados.";
    bad[0].focus();
    return;
  }
  $("[data-error]").textContent = "";
  try { sessionStorage.setItem("ws-reserva", JSON.stringify({ nombre: form.nombre.value, email: form.email.value })); } catch {}
  const code = "WS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const qs = new URLSearchParams({ f: q.get("f") || 0, h: q.get("h") || 0, p: pers, plan: form.plan.value, code });
  location.href = `confirmacion.html?${qs}`;
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
