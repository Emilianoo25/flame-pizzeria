// =========================================================
// FLAME — Catálogo
// =========================================================

import { menu } from "../data/menu.js";
import { agregarItem } from "./carrito.js";

let categoriaActiva = "pizza";
let itemSeleccionado = null;
const acompañamientos = menu.filter((i) => i.esAcompañamiento);

const fmt = (n) => n.toLocaleString("es-AR");

function placeholderSrc() {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>
      <rect width='300' height='300' fill='%231A1715'/>
      <circle cx='150' cy='150' r='120' fill='%23261F1C' stroke='%23C8923D' stroke-width='2'/>
      <text x='150' y='140' font-family='serif' font-size='60' text-anchor='middle' fill='%23F39B2D'>🍕</text>
      <text x='150' y='190' font-family='serif' font-size='18' text-anchor='middle' fill='%23C8923D'>FLAME</text>
    </svg>`
  )}`;
}

function fixImgError(img) {
  img.onerror = null;
  img.src = placeholderSrc();
}

// ── Seleccionar ítem → actualiza hero ────────────────────
function seleccionarItem(item) {
  itemSeleccionado = item;

  const wrap = document.getElementById("hero-wrap");
  wrap?.classList.add("transitioning");

  setTimeout(() => {
    const heroImg = document.getElementById("hero-img");
    if (heroImg) {
      heroImg.src = item.img;
      heroImg.alt = item.nombre;
      heroImg.onerror = () => fixImgError(heroImg);
    }
    document.getElementById("hero-nombre").textContent = item.nombre;
    document.getElementById("hero-desc").textContent = item.descripcion;
    document.getElementById("hero-precio").textContent = `$${fmt(item.precio)}`;

    const qtyInput = document.getElementById("hero-qty");
    if (qtyInput) qtyInput.value = 1;

    renderOrderBump(item);
    wrap?.classList.remove("transitioning");
  }, 180);

  // Marcar activo en ambos grids
  document.querySelectorAll(".pizza-chip, .featured-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.id === item.id);
  });
}

// ── Order bump ───────────────────────────────────────────
function renderOrderBump(item) {
  const bump = document.getElementById("order-bump");
  const lista = document.getElementById("bump-lista");
  if (!bump || !lista) return;

  if (item.categoria !== "pizza") {
    bump.style.display = "none";
    return;
  }

  bump.style.display = "block";
  lista.innerHTML = acompañamientos.map((a) => `
    <div class="bump-item">
      <label class="bump-label">
        <input type="checkbox" class="bump-check" data-id="${a.id}" data-nombre="${a.nombre}" data-precio="${a.precio}">
        <span class="bump-nombre">${a.nombre}</span>
        <span class="bump-precio">$${fmt(a.precio)}</span>
      </label>
      <div class="bump-qty-wrap" id="bump-qty-${a.id}" style="display:none">
        <button class="qty-btn" data-ba="menos" data-bid="${a.id}">−</button>
        <span class="bqv" data-bid="${a.id}">1</span>
        <button class="qty-btn" data-ba="mas" data-bid="${a.id}">+</button>
      </div>
    </div>`).join("");

  lista.querySelectorAll(".bump-check").forEach((chk) => {
    chk.addEventListener("change", () => {
      const qw = document.getElementById(`bump-qty-${chk.dataset.id}`);
      if (qw) qw.style.display = chk.checked ? "flex" : "none";
    });
  });

  lista.querySelectorAll("[data-ba]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = lista.querySelector(`.bqv[data-bid="${btn.dataset.bid}"]`);
      if (!el) return;
      let v = parseInt(el.textContent);
      el.textContent = btn.dataset.ba === "mas" ? v + 1 : Math.max(1, v - 1);
    });
  });
}

// ── Fila de destacados ───────────────────────────────────
function renderFeatured() {
  const container = document.getElementById("featured-chips");
  if (!container) return;

  // Mostrar las pizzas con destacada:true de la categoría activa (o todas si no es pizza)
  const destacadas = menu.filter(
    (i) => i.categoria === categoriaActiva && !i.esAcompañamiento && i.destacada
  );
  // Si hay menos de 2, tomar las primeras 4 de la categoría
  const items = destacadas.length >= 2
    ? destacadas.slice(0, 4)
    : menu.filter((i) => i.categoria === categoriaActiva && !i.esAcompañamiento).slice(0, 4);

  container.innerHTML = items.map((item) => `
    <div class="featured-chip ${itemSeleccionado?.id === item.id ? "active" : ""}" data-id="${item.id}" tabindex="0" role="button">
      <div class="chip-img-wrap">
        <img src="${item.img}" alt="${item.nombre}" loading="lazy">
      </div>
      <span class="chip-name">${item.nombre.split(" ").slice(0, 2).join(" ")}</span>
    </div>`).join("");

  container.querySelectorAll(".featured-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const item = menu.find((i) => i.id === chip.dataset.id);
      if (item) seleccionarItem(item);
    });
    chip.addEventListener("keydown", (e) => { if (e.key === "Enter") chip.click(); });
    chip.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => fixImgError(img));
    });
  });
}

// ── Grid principal ───────────────────────────────────────
function renderGrid() {
  const grid = document.getElementById("pizza-grid");
  if (!grid) return;

  const items = menu.filter((i) => i.categoria === categoriaActiva && !i.esAcompañamiento);

  grid.innerHTML = items.map((item) => `
    <div class="pizza-chip ${itemSeleccionado?.id === item.id ? "active" : ""}" data-id="${item.id}" tabindex="0" role="listitem">
      <div class="chip-img-wrap">
        <img src="${item.img}" alt="${item.nombre}" loading="lazy">
      </div>
      <span class="chip-name">${item.nombre}</span>
    </div>`).join("");

  grid.querySelectorAll(".pizza-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const item = menu.find((i) => i.id === chip.dataset.id);
      if (!item) return;
      if (window.innerWidth < 768) openModal(item);
      else seleccionarItem(item);
    });
    chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") chip.click(); });
    chip.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => fixImgError(img));
    });
  });

  // Flecha scroll
  const arrow = document.getElementById("grid-arrow");
  if (arrow) {
    arrow.style.display = items.length > 6 ? "flex" : "none";
    arrow.onclick = () => grid.scrollBy({ left: 280, behavior: "smooth" });
  }
}

// ── Tabs ─────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaActiva = btn.dataset.cat;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const primero = menu.find((i) => i.categoria === categoriaActiva && !i.esAcompañamiento);
      if (primero) seleccionarItem(primero);
      renderFeatured();
      renderGrid();
    });
  });
}

// ── Botón añadir (hero desktop) ──────────────────────────
function initHeroAddBtn() {
  const btn = document.getElementById("hero-add-btn");
  const qtyInput = document.getElementById("hero-qty");

  document.getElementById("hero-qty-menos")?.addEventListener("click", () => {
    const v = parseInt(qtyInput?.value || 1);
    if (qtyInput && v > 1) qtyInput.value = v - 1;
  });
  document.getElementById("hero-qty-mas")?.addEventListener("click", () => {
    const v = parseInt(qtyInput?.value || 1);
    if (qtyInput) qtyInput.value = v + 1;
  });

  btn?.addEventListener("click", () => {
    if (!itemSeleccionado) return;
    const cantidad = parseInt(qtyInput?.value || 1);
    agregarItem({ id: itemSeleccionado.id, nombre: itemSeleccionado.nombre, precio: itemSeleccionado.precio, cantidad });

    // Bump
    document.querySelectorAll(".bump-check:checked").forEach((chk) => {
      const valEl = document.querySelector(`.bqv[data-bid="${chk.dataset.id}"]`);
      const cantBump = valEl ? parseInt(valEl.textContent) : 1;
      agregarItem({ id: chk.dataset.id, nombre: chk.dataset.nombre, precio: parseInt(chk.dataset.precio), cantidad: cantBump });
      chk.checked = false;
      const qw = document.getElementById(`bump-qty-${chk.dataset.id}`);
      if (qw) qw.style.display = "none";
    });

    btn.textContent = "✓ Agregado";
    btn.classList.add("added");
    setTimeout(() => { btn.textContent = "Añadir al Carrito"; btn.classList.remove("added"); }, 1500);
    if (qtyInput) qtyInput.value = 1;
  });
}

// ── Modal mobile ─────────────────────────────────────────
function openModal(item) {
  const modal = document.getElementById("modal");
  const overlay = document.getElementById("modal-overlay");

  document.getElementById("modal-img").src = item.img;
  document.getElementById("modal-img").onerror = () => fixImgError(document.getElementById("modal-img"));
  document.getElementById("modal-nombre").textContent = item.nombre;
  document.getElementById("modal-desc").textContent = item.descripcion;
  document.getElementById("modal-precio").textContent = `$${fmt(item.precio)}`;
  document.getElementById("modal-qty").value = 1;

  const modalBump = document.getElementById("modal-bump");
  if (item.categoria === "pizza" && modalBump) {
    modalBump.style.display = "block";
    modalBump.innerHTML = `<p class="bump-title">¿Sumás para acompañar?</p>` +
      acompañamientos.map((a) => `
        <div class="bump-item">
          <label class="bump-label">
            <input type="checkbox" class="mbump-check" data-id="${a.id}" data-nombre="${a.nombre}" data-precio="${a.precio}">
            <span class="bump-nombre">${a.nombre}</span>
            <span class="bump-precio">$${fmt(a.precio)}</span>
          </label>
          <div class="bump-qty-wrap" id="mbump-qty-${a.id}" style="display:none">
            <button class="qty-btn" data-mba="menos" data-mbid="${a.id}">−</button>
            <span class="mbqv" data-mbid="${a.id}">1</span>
            <button class="qty-btn" data-mba="mas" data-mbid="${a.id}">+</button>
          </div>
        </div>`).join("");

    modalBump.querySelectorAll(".mbump-check").forEach((chk) => {
      chk.addEventListener("change", () => {
        const qw = document.getElementById(`mbump-qty-${chk.dataset.id}`);
        if (qw) qw.style.display = chk.checked ? "flex" : "none";
      });
    });
    modalBump.querySelectorAll("[data-mba]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = modalBump.querySelector(`.mbqv[data-mbid="${btn.dataset.mbid}"]`);
        if (!el) return;
        let v = parseInt(el.textContent);
        el.textContent = btn.dataset.mba === "mas" ? v + 1 : Math.max(1, v - 1);
      });
    });
  } else if (modalBump) {
    modalBump.style.display = "none";
  }

  modal?.classList.add("open");
  overlay?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal")?.classList.remove("open");
  document.getElementById("modal-overlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function initModal() {
  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.getElementById("modal-overlay")?.addEventListener("click", closeModal);

  document.getElementById("modal-qty-menos")?.addEventListener("click", () => {
    const q = document.getElementById("modal-qty");
    if (q && parseInt(q.value) > 1) q.value = parseInt(q.value) - 1;
  });
  document.getElementById("modal-qty-mas")?.addEventListener("click", () => {
    const q = document.getElementById("modal-qty");
    if (q) q.value = parseInt(q.value) + 1;
  });

  document.getElementById("modal-add-btn")?.addEventListener("click", () => {
    const nombre = document.getElementById("modal-nombre")?.textContent;
    const precio = parseInt(document.getElementById("modal-precio")?.textContent.replace(/\D/g, ""));
    const cantidad = parseInt(document.getElementById("modal-qty")?.value || 1);
    const item = menu.find((i) => i.nombre === nombre);
    if (!item) return;

    agregarItem({ id: item.id, nombre, precio, cantidad });

    document.querySelectorAll(".mbump-check:checked").forEach((chk) => {
      const el = document.querySelector(`.mbqv[data-mbid="${chk.dataset.id}"]`);
      agregarItem({ id: chk.dataset.id, nombre: chk.dataset.nombre, precio: parseInt(chk.dataset.precio), cantidad: el ? parseInt(el.textContent) : 1 });
    });

    closeModal();
  });
}

// ── Init ─────────────────────────────────────────────────
export function initCatalogo() {
  initTabs();
  initHeroAddBtn();
  initModal();

  const primera = menu.find((i) => i.categoria === "pizza" && !i.esAcompañamiento);
  if (primera) seleccionarItem(primera);

  renderFeatured();
  renderGrid();
}
