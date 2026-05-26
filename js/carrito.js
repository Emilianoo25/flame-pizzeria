// =========================================================
// FLAME — Lógica del carrito (localStorage)
// =========================================================

const STORAGE_KEY = "flame_carrito";

export function getCarrito() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCarrito(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/**
 * Agrega o incrementa un ítem.
 * @param {{ id, nombre, precio, cantidad }} item
 */
export function agregarItem(item) {
  const carrito = getCarrito();
  // Cada llamada crea una línea independiente (para order bump).
  // Si el mismo id y precio ya existe, suma cantidad.
  const existente = carrito.find(
    (i) => i.id === item.id && i.precio === item.precio
  );
  if (existente) {
    existente.cantidad += item.cantidad;
  } else {
    carrito.push({ ...item });
  }
  saveCarrito(carrito);
  dispatchUpdate();
}

export function cambiarCantidad(index, delta) {
  const carrito = getCarrito();
  if (!carrito[index]) return;
  carrito[index].cantidad = Math.max(1, carrito[index].cantidad + delta);
  saveCarrito(carrito);
  dispatchUpdate();
}

export function eliminarItem(index) {
  const carrito = getCarrito();
  carrito.splice(index, 1);
  saveCarrito(carrito);
  dispatchUpdate();
}

export function vaciarCarrito() {
  saveCarrito([]);
  dispatchUpdate();
}

export function totalCarrito() {
  return getCarrito().reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

export function cantidadTotal() {
  return getCarrito().reduce((acc, i) => acc + i.cantidad, 0);
}

function dispatchUpdate() {
  window.dispatchEvent(new CustomEvent("carritoUpdate"));
}

// ── WhatsApp checkout ────────────────────────────────────
export function generarMensajeWA() {
  const carrito = getCarrito();
  if (!carrito.length) return null;
  const lineas = carrito
    .map((i) => `${i.cantidad}x ${i.nombre} — $${i.precio.toLocaleString("es-AR")}`)
    .join("\n");
  const total = totalCarrito().toLocaleString("es-AR");
  return `🔥 *Pedido Flame*\n\n${lineas}\n\n*Total: $${total}*`;
}

export function pedirPorWhatsApp() {
  const msg = generarMensajeWA();
  if (!msg) return;
  const url = `https://wa.me/5491121617331?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}
