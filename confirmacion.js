// Confirmación de reserva · lee los datos de la URL (prototipo)
const $ = (s) => document.querySelector(s);
const fmt = (n) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n) + " €";
const BASE = 890;
// [texto, suplemento, inicio, fin, fecha límite de cancelación / pago del resto]
const FECHAS = [
  ["12–17 may 2027", 0, "20270512", "20270517", "12 abr 2027", "12 may 2027"],
  ["9–14 jun 2027", 0, "20270609", "20270614", "10 may 2027", "9 jun 2027"],
  ["7–12 jul 2027", 60, "20270707", "20270712", "7 jun 2027", "7 jul 2027"],
  ["4–9 ago 2027", 60, "20270804", "20270809", "5 jul 2027", "4 ago 2027"],
];
const HABS = [["Compartida (2 camas)", 0], ["Individual", 220], ["Doble con vistas al mar", 120]];
const q = new URLSearchParams(location.search);
const idx = (k, max) => Math.min(max - 1, Math.max(0, Number(q.get(k)) || 0));
const F = FECHAS[idx("f", FECHAS.length)];
const H = HABS[idx("h", HABS.length)];
const pers = Math.min(6, Math.max(1, Number(q.get("p")) || 2));
const senal = q.get("plan") === "senal";
const total = (BASE + F[1] + H[1]) * pers;
const paid = senal ? Math.round(total * 0.3) : total;
const code = /^WS-[A-Z0-9]{6}$/.test(q.get("code") || "") ? q.get("code") : "WS-" + Math.random().toString(36).slice(2, 8).toUpperCase();

let who = {}; try { who = JSON.parse(sessionStorage.getItem("ws-reserva") || "{}"); } catch {}
const name = (who.nombre || "").trim();
if (name) $("[data-c-name]").textContent = name; else $("#c-title").textContent = "¡Reserva confirmada!";
const email = (who.email || "").trim();
if (email) $("[data-c-email]").textContent = email;
$("[data-c-code]").textContent = code;

$("[data-s-fecha]").textContent = F[0];
$("[data-s-hab]").textContent = H[0];
$("[data-s-pers]").textContent = pers;
$("[data-s-total]").textContent = fmt(total);
$("[data-s-paid]").textContent = fmt(paid);
$("[data-s-left]").textContent = fmt(total - paid);
$("[data-c-paid]").textContent = senal ? `Has pagado la señal de ${fmt(paid)}.` : `Has pagado ${fmt(paid)}. No queda nada pendiente.`;
$("[data-c-start]").textContent = F[5];
$("[data-c-cancel]").textContent = F[4];
if (senal) {
  $("[data-c-rest-date]").textContent = F[4];
  $("[data-c-rest-text]").textContent = `Cobraremos automáticamente los ${fmt(total - paid)} restantes en la misma tarjeta.`;
} else $("[data-c-rest]").hidden = true;

$("[data-copy]").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText(code); e.target.textContent = "Copiado"; } catch {}
});

$("[data-ics]").addEventListener("click", () => {
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//WellnessStay//ES", "BEGIN:VEVENT",
    `UID:${code}@wellnessstay`, `DTSTART;VALUE=DATE:${F[2]}`, `DTEND;VALUE=DATE:${F[3]}`,
    "SUMMARY:Amanecer en el Mediterráneo · WellnessStay", "LOCATION:Sant Josep de sa Talaia\\, Ibiza",
    `DESCRIPTION:Código de reserva ${code}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "retiro-ibiza.ics";
  a.click();
  URL.revokeObjectURL(a.href);
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
