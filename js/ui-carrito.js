// =========================================================
// FLAME — UI del carrito (drawer lateral)
// =========================================================

import {
  getCarrito,
  cambiarCantidad,
  eliminarItem,
  totalCarrito,
  cantidadTotal,
  pedirPorWhatsApp,
  vaciarCarrito,
} from "./carrito.js";

// ── Elementos ────────────────────────────────────────────
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const drawer = document.getElementById("cart-drawer");
const drawerOverlay = document.getElementById("cart-overlay");
const drawerClose = document.getElementById("cart-close");
const drawerItems = document.getElementById("cart-items");
const drawerTotal = document.getElementById("cart-total");
const drawerCheckout = document.getElementById("cart-checkout");
const drawerEmpty = document.getElementById("cart-empty");

// ── Abrir / cerrar ───────────────────────────────────────
function openDrawer() {
  drawer.classList.add("open");
  drawerOverlay.classList.add("visible");
  document.body.style.overflow = "hidden";
  renderDrawer();
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawerOverlay.classList.remove("visible");
  document.body.style.overflow = "";
}

cartBtn?.addEventListener("click", openDrawer);
drawerClose?.addEventListener("click", closeDrawer);
drawerOverlay?.addEventListener("click", closeDrawer);

// ── Render ───────────────────────────────────────────────
export function renderDrawer() {
  const carrito = getCarrito();
  const total = totalCarrito();
  const qty = cantidadTotal();

  // Contador del ícono
  if (cartCount) {
    cartCount.textContent = qty > 0 ? qty : "";
    cartCount.style.display = qty > 0 ? "flex" : "none";
  }

  if (!drawerItems) return;

  if (!carrito.length) {
    drawerEmpty.style.display = "flex";
    drawerItems.innerHTML = "";
    drawerTotal.textContent = "$0";
    drawerCheckout.disabled = true;
    return;
  }

  drawerEmpty.style.display = "none";
  drawerCheckout.disabled = false;
  drawerTotal.textContent = `$${total.toLocaleString("es-AR")}`;

  drawerItems.innerHTML = carrito
    .map(
      (item, i) => `
    <div class="cart-line" data-index="${i}">
      <div class="cart-line-info">
        <span class="cart-line-name">${item.nombre}</span>
        <span class="cart-line-price">$${(item.precio * item.cantidad).toLocaleString("es-AR")}</span>
      </div>
      <div class="cart-line-controls">
        <button class="qty-btn" data-action="menos" data-index="${i}">−</button>
        <span class="qty-val">${item.cantidad}</span>
        <button class="qty-btn" data-action="mas" data-index="${i}">+</button>
        <button class="del-btn" data-index="${i}" title="Eliminar">✕</button>
      </div>
    </div>`
    )
    .join("");

  // Eventos dinámicos
  drawerItems.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      const delta = btn.dataset.action === "mas" ? 1 : -1;
      cambiarCantidad(idx, delta);
    });
  });

  drawerItems.querySelectorAll(".del-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      eliminarItem(idx);
    });
  });
}

// ── Checkout WhatsApp ────────────────────────────────────
drawerCheckout?.addEventListener("click", () => {
  pedirPorWhatsApp();
  closeDrawer();
  // Trigger post-purchase animation
  window.dispatchEvent(new CustomEvent("pedidoEnviado"));
  setTimeout(() => vaciarCarrito(), 500);
});

// ── Sync en tiempo real ──────────────────────────────────
window.addEventListener("carritoUpdate", renderDrawer);

// Inicializar contador al cargar
renderDrawer();
