// =========================================================
// FLAME — Entry point
// =========================================================

import { initCatalogo } from "./catalogo.js";
import "./ui-carrito.js";
import { initLanding, initChipGlow, initPostCompra } from "./animaciones.js";

// Módulos ES ya corren después del DOM — no usar DOMContentLoaded
initLanding();
initCatalogo();
initChipGlow();
initPostCompra();
