// Publica tu retiro · solicitud de alta (prototipo, no envía datos)
const $ = (s) => document.querySelector(s);
const form = $("[data-apply]");
const clear = (e) => e.target.removeAttribute("aria-invalid");
form.addEventListener("input", clear);
form.addEventListener("change", clear);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  const bad = [...form.querySelectorAll("[required]")].filter((el) =>
    el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity());
  bad.forEach((el) => el.setAttribute("aria-invalid", "true"));
  if (bad.length) {
    $("[data-error]").textContent = bad.length === 1 && bad[0].name === "terms"
      ? "Acepta la política de privacidad para continuar." : "Revisa los campos marcados.";
    bad[0].focus();
    return;
  }
  $("[data-error]").textContent = "";
  $("[data-ok-email]").textContent = form.email.value;
  [...form.children].forEach((el) => { if (!el.matches("[data-ok]")) el.hidden = true; });
  const ok = $("[data-ok]");
  ok.hidden = false;
  ok.focus();
});

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
