# 🔥 Flame Pizzería — E-commerce estático

## Cómo editar el menú
Abrí `data/menu.js` y modificá el array. Solo tocás ese archivo para:
- **Cambiar precios**: editá el campo `precio`
- **Cambiar nombre/descripción**: editá `nombre` / `descripcion`
- **Activar más pizzas**: descomentá los bloques al final del archivo

## Cómo agregar fotos
Copiá las imágenes con este naming exacto:
- `img/pizzas/muzzarella.jpg`
- `img/pizzas/napolitana.jpg`
- `img/porciones/faina.jpg`
- etc.

El id del producto en `menu.js` debe coincidir con el nombre del archivo.

## Deploy en Vercel
1. Subí la carpeta a GitHub
2. En Vercel: New Project → importá el repo → **no cambies nada** (build command vacío, output dir vacío)
3. Deploy ✓

## Número WhatsApp
Editá en `js/carrito.js` la línea:
```js
const url = `https://wa.me/5491121617331?text=...`
```

## Estructura
```
├── index.html
├── data/
│   └── menu.js        ← ÚNICO archivo que editás para el menú
├── css/
│   └── main.css
├── js/
│   ├── main.js
│   ├── catalogo.js
│   ├── carrito.js
│   ├── ui-carrito.js
│   └── animaciones.js
└── img/
    ├── logo-flame.png
    ├── pizzas/
    ├── porciones/
    └── empanadas/
```
