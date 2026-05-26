// =========================================================
// FLAME — Animaciones
// La transición landing→catálogo funciona con CSS puro.
// GSAP es mejora opcional encima.
// =========================================================

// ── 1. LANDING → CATÁLOGO ────────────────────────────────
export function initLanding() {
  const landing  = document.getElementById("landing");
  const catalogo = document.getElementById("catalogo");
  const enterBtn = document.getElementById("enter-btn");

  if (!enterBtn || !landing || !catalogo) return;

  // Pulso del glow con CSS keyframes (no necesita GSAP)
  const glow = document.getElementById("horno-glow");
  if (glow) glow.classList.add("pulse");

  enterBtn.addEventListener("click", () => {
    enterBtn.disabled = true;

    // Intentar con GSAP si está disponible
    if (window.gsap) {
      animarAperturaGSAP(landing, catalogo);
    } else {
      // CSS fallback — siempre funciona
      animarAperturaCss(landing, catalogo);
    }
  });
}

function animarAperturaGSAP(landing, catalogo) {
  const gsap = window.gsap;
  const puerta = document.getElementById("horno-puerta");
  const glow   = document.getElementById("horno-glow");

  gsap.timeline({
    onComplete: () => mostrarCatalogo(landing, catalogo),
  })
  .to(puerta, { scaleY: 0, transformOrigin: "bottom center", duration: 1.1, ease: "power3.inOut" })
  .to(glow,   { opacity: 1, scale: 1.3, duration: 0.7, ease: "power2.out" }, "-=0.5")
  .to(landing, { opacity: 0, duration: 0.35 }, "-=0.15");
}

function animarAperturaCss(landing, catalogo) {
  // Abre la puerta moviendo el elemento hacia arriba con CSS
  const puerta = document.getElementById("horno-puerta");
  const glow   = document.getElementById("horno-glow");

  if (puerta) {
    puerta.style.transition = "transform 1.1s cubic-bezier(0.76,0,0.24,1)";
    puerta.style.transformOrigin = "bottom center";
    puerta.style.transform = "scaleY(0)";
  }
  if (glow) {
    glow.style.transition = "opacity 0.7s ease";
    glow.style.opacity = "1";
  }

  // Fade out landing después de que la puerta abra
  setTimeout(() => {
    landing.style.transition = "opacity 0.4s ease";
    landing.style.opacity = "0";
    setTimeout(() => mostrarCatalogo(landing, catalogo), 420);
  }, 800);
}

function mostrarCatalogo(landing, catalogo) {
  landing.style.display = "none";
  catalogo.style.display = "flex";

  // Animar entrada del catálogo
  if (window.gsap) {
    const gsap = window.gsap;
    gsap.from(".catalog-hero",   { opacity: 0, duration: 0.6, ease: "power2.out" });
    gsap.from("#hero-nombre",    { y: -25, opacity: 0, duration: 0.7, delay: 0.1, ease: "power3.out" });
    gsap.from("#hero-desc",      { y: -15, opacity: 0, duration: 0.6, delay: 0.2, ease: "power2.out" });
    gsap.from(".hero-pizza-wrap",{ scale: 0.8, opacity: 0, duration: 0.8, delay: 0.15, ease: "back.out(1.4)" });
    gsap.from(".featured-strip", { y: 20, opacity: 0, duration: 0.6, delay: 0.35, ease: "power2.out" });
    gsap.from(".grid-section",   { y: 16, opacity: 0, duration: 0.5, delay: 0.5,  ease: "power2.out" });
  } else {
    catalogo.style.opacity = "0";
    catalogo.style.transition = "opacity 0.5s ease";
    requestAnimationFrame(() => { catalogo.style.opacity = "1"; });
  }
}

// ── 2. HOVER GLOW EN CHIPS ───────────────────────────────
export function initChipGlow() {
  if (!window.gsap) return;
  const gsap = window.gsap;

  document.addEventListener("mouseover", (e) => {
    const wrap = e.target.closest(".pizza-chip, .featured-chip")?.querySelector(".chip-img-wrap");
    if (!wrap) return;
    gsap.to(wrap, { boxShadow: "0 0 16px 4px rgba(243,155,45,0.52)", duration: 0.22, overwrite: true });
  });

  document.addEventListener("mouseout", (e) => {
    const chip = e.target.closest(".pizza-chip, .featured-chip");
    const wrap = chip?.querySelector(".chip-img-wrap");
    if (!wrap || chip.classList.contains("active")) return;
    gsap.to(wrap, { boxShadow: "none", duration: 0.3, overwrite: true });
  });
}

// ── 3. POST-COMPRA: PIZZA AL HORNO ───────────────────────
export function initPostCompra() {
  window.addEventListener("pedidoEnviado", mostrarPostCompra);
}

function mostrarPostCompra() {
  const overlay = document.getElementById("post-compra");
  if (!overlay) return;
  overlay.style.display = "flex";

  if (!window.gsap) {
    overlay.addEventListener("click", () => { overlay.style.display = "none"; }, { once: true });
    return;
  }

  const gsap  = window.gsap;
  const pizza = document.getElementById("pc-pizza");
  const puerta = document.getElementById("pc-puerta");
  const glow  = document.getElementById("pc-glow");
  const msg   = document.getElementById("pc-msg");

  gsap.set(overlay, { opacity: 0 });

  gsap.timeline()
    .to(overlay, { opacity: 1, duration: 0.5 })
    .fromTo(pizza,  { y: 180, opacity: 0, scale: 0.6 },
                    { y: 0,   opacity: 1, scale: 1, duration: 1, ease: "back.out(1.5)" })
    .to(pizza,  { y: -28, scale: 0.65, duration: 0.75, ease: "power2.inOut" }, "+=0.2")
    .to(puerta, { scaleY: 1, transformOrigin: "top center", duration: 0.65, ease: "power3.inOut" }, "-=0.1")
    .to(glow,   { opacity: 1, scale: 1.2, duration: 0.5, ease: "power2.out" }, "-=0.3")
    .from(msg,  { y: 24, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.1");

  overlay.addEventListener("click", () => {
    gsap.to(overlay, {
      opacity: 0, duration: 0.35,
      onComplete: () => {
        overlay.style.display = "none";
        gsap.set([pizza, puerta, glow, msg], { clearProps: "all" });
      },
    });
  }, { once: true });
}
