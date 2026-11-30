// Ayuda · buscador de preguntas, formulario de contacto y barra (prototipo)
const $ = (s) => document.querySelector(s);

// Buscador de preguntas frecuentes
const search = $("[data-h-search]");
if (search) {
  const input = search.querySelector("input");
  const faqs = [...document.querySelectorAll("[data-faqs] .faq")];
  const empty = $("[data-h-empty]");
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const filter = () => {
    const t = norm(input.value.trim());
    let n = 0;
    faqs.forEach((f) => { const hit = !t || norm(f.textContent).includes(t); f.hidden = !hit; if (hit) n++; f.open = !!t && hit && n <= 3; });
    if (empty) empty.hidden = n > 0;
  };
  input.addEventListener("input", filter);
  search.addEventListener("submit", (e) => { e.preventDefault(); filter(); $("[data-faqs]").scrollIntoView({ behavior: "smooth", block: "start" }); });
}

// Formulario de contacto
const form = $("[data-contact]");
if (form) {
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
}

const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
