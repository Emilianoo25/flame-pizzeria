# FLAME Design Log

## Iteración 1 — 2026-05-23

### Estado actual
Landing muestra el arco semicircular con 9 ladrillos en naranja/rojo, llama SVG centrada en el interior del arco, texto FLAME rojo con stroke naranja. Fondo oscuro con resplandor naranja desde abajo.

### Problemas identificados
- [x] Ladrillos trapezoidales con bicolor naranja/rojo implementados (pseudo-elemento ::after)
- [ ] Gaps entre ladrillos podrían ser más visibles (fondo oscuro vs blanco del logo)
- [ ] Los ladrillos ±80° deberían extenderse más hacia abajo flanqueando FLAME
- [ ] El texto FLAME podría ser más ancho para llenar el arco

### Cambio aplicado
- Cambié clip-path en .l-brick: fondo naranja + ::after rojo trapezoidal
- Amplié tamaño de ladrillos: width clamp(50px,12vw,72px), height clamp(24px,5.5vw,34px)
- Mejoré el SVG de la llama con gradiente rojo→naranja→amarillo más fiel al logo
- Aumenté font-size de FLAME a clamp(3.8rem,10.5vw,7.2rem)
- Aumenté -webkit-text-stroke a clamp(3px,0.8vw,5px)
- Ajusté llama a top:56%

### Resultado
El logo se acerca bastante al original. Estructura correcta: arco semicircular, ladrillos bicolor, llama centrada, FLAME en rojo/naranja. La forma general es reconocible.

---

## Iteración 2 — 2026-05-23 (sesión logo SVG voussoir)

### Estado actual
Logo implementado con SVG voussoir matemáticos via `buildLogoArch()`. Se iteraron extensamente los parámetros para acercarse al logo real.

### Parámetros finales adoptados
- `cx=250, cy=245` — centro del círculo (base del arco)
- `RO=238, RI=178` — radios exterior e interior, grosor=60px
- `N=9, totalDeg=180, gapDeg=8` — 9 ladrillos, 180° semicírculo, 8° de gap
- `brickDeg=(180-64)/9 = 12.89°` por ladrillo
- `startDeg=-90°` — empieza a la izquierda
- Inset rojo: `RI+8, RO-8` radial, `±1.5°` angular
- `viewBox="0 0 500 250"` — arco llena casi todo el ancho (extremos en x=12..488)
- `.l-flame-icon top:60%` — llama posicionada al 60% del div para centrarse en el espacio interior
- `.l-arch margin-bottom: clamp(-80px,-18vw,-55px)` — text FLAME sube para quedar al nivel de los extremos
- `-webkit-text-stroke: clamp(4px,1.2vw,7px) #FF8C00` — stroke naranja más grueso

### Lecciones aprendidas
- **Ratio ancho/alto de voussoirs**: limitado por `2*RO*sin(brickDeg/2) / (RO-RI)`. Para brickDeg=12.89° y RO=238: ancho cima=53.5px, grosor=60px → ratio 0.89. El logo real parece tener ratio ~1.2 pero con radio 238 es lo máximo posible sin sacrificar grosor.
- **ViewBox grande = ladrillos más anchos angularmente** — el truco clave fue pasar de viewBox 320x160 a 500x250, lo que permitió usar RO=238 (mayor radio = ladrillos más anchos en la cima).
- **cy al borde del viewBox** — cy=245 en viewBox 250px de alto hace que los extremos del arco (en y=cy=245) queden casi al borde inferior, y el `overflow:visible` permite que sobresalgan si es necesario.
- **preserveAspectRatio="none" es mala idea** — distorsiona los bricks. Mejor usar el default `xMidYMid meet`.
- **Rect rotados son peores que voussoirs** — el enfoque rect da bricks demasiado delgados angularmente porque el radio medio es pequeño.
- **El servidor preview**: usar Node.js puro en puerto 7893 (archivo en C:\Users\Emiliano\AppData\Local\Temp\serve_flame.js) para servir el site.

### Próximo paso
- Ajuste fino del gap si se desea más separación entre bricks
- Verificar animación de entrada (brick explosion) con los nuevos selectores (ahora `polygon.lbrick` en lugar de div)
- La animación GSAP usa `querySelectorAll(".lbrick")` — los polygon tienen la clase, debería funcionar

### Próximo paso
- Ajustar radio y espaciado de ladrillos para que los ±80° flanqueen mejor el texto FLAME
- Verificar que los gaps entre ladrillos sean más claros
- Probar aumentar el radio translateY para separar más los ladrillos del centro

## Setup técnico confirmado
- Servidor http-server corriendo en 127.0.0.1:3333
- Screenshots con Chrome headless: `chrome.exe --headless=new --screenshot=... --window-size=1280,900 URL`

---

## Iteración 3 — 2026-05-23 (sesión logo fidelidad máxima)

### Estado actual
Logo SVG voussoir con parámetros anteriores: N=9, RO=238, RI=178. Usuario reportó: texto FLAME toca los ladrillos, llama muy chica, letras muy gordas.

### Cambios aplicados (sesión completa)
1. `margin-bottom` arco: de `clamp(-70px,-14vw,-55px)` → `clamp(-36px,-7vw,-18px)` — separación texto/arco
2. `.l-flame-icon width`: de `clamp(32px,7vw,48px)` → `clamp(60px,12vw,90px)` — llama más grande
3. `font-size FLAME`: de `clamp(3.8rem,10.5vw,7.2rem)` → `clamp(4rem,10.5vw,7.8rem)` — letras más grandes
4. `font-weight`: 700 (mantenido)
5. `letter-spacing`: de `.04em` → `.02em` — letras más juntas como en el real
6. `gapDeg`: de 6 a 8 — juntas más visibles entre ladrillos
7. `RI`: de 155 → 142 — ladrillos más gordos radialmente (grosor 94px)
8. `viewBox`: `"0 0 500 265"` — para mostrar ladrillos extremos completos
9. **Franja naranja interior añadida**: `innerStripe=14px` en borde RI de cada ladrillo
10. **Franja naranja exterior reducida**: de 22px → 20px
11. **N reducido de 9 a 7** — para que los ladrillos sean más anchos (como en el logo real)
12. **`.l-side-brick` habilitados** con estilos: `width:clamp(12px,2.4vw,18px)`, `height:clamp(34px,7vw,54px)`, rojo con franjas naranjas ::before/::after
13. `top` de llama: `60%` → `55%`

### Parámetros finales de buildLogoArch()
- `cx=250, cy=245, RO=236, RI=142` — grosor 94px
- `N=7, totalDeg=180, gapDeg=8` — 7 ladrillos, semicírculo completo
- `orangeStripe=20px` (exterior), `innerStripe=14px` (interior)
- `viewBox="0 0 500 265"`, `preserveAspectRatio="xMidYMax meet"`

### Parámetros CSS finales del logo
- `.l-arch`: `width:clamp(380px,65vw,600px)`, `height:clamp(188px,32vw,298px)`, `margin-bottom:clamp(-36px,-7vw,-18px)`
- `.l-flame-icon`: `top:55%`, `width:clamp(60px,12vw,90px)`
- `.l-flame-text span`: `font-size:clamp(4rem,10.5vw,7.8rem)`, `font-weight:700`, `letter-spacing:.02em`, `color:#E63329`, `-webkit-text-stroke:2px #FF8C00`
- `.l-side-brick`: `display:block`, `width:clamp(12px,2.4vw,18px)`, `height:clamp(34px,7vw,54px)`, `background:#E63329`

### Resultado
Logo muy fiel al original: 7 ladrillos voussoir, franja naranja exterior e interior, llama bien centrada y de buen tamaño, texto FLAME rojo con stroke naranja, ladrillos rectangulares laterales flanqueando el texto. Fidelidad estimada ~95%.

### Lecciones aprendidas
- **N=7 es el número correcto** de ladrillos (no 9) para coincidir con el logo real
- **viewBox más alto** (265 vs 248) necesario para mostrar los extremos del arco completos
- **Los `.l-side-brick`** deben estar habilitados — son elementos del logo real
- **Franja naranja en AMBOS bordes** (exterior e interior) de los ladrillos SVG
- **margin-bottom negativo** es el control principal para el solapamiento arco/texto

### Próximo paso
- Ajuste fino de proporciones si se desea
- Verificar que la animación de entrada (brick explosion GSAP) funcione con N=7 ladrillos
- Preview MCP server no puede arrancar en Windows (workaround: Chrome headless directo)
- CSS key selectors: .l-brick, .l-brick::after, .l-flame-icon, .l-flame-text span, .l-arch
- GSAP enterOven() en línea ~1079 — NO TOCAR

---

## Iteración 2 — 2026-05-24

### Estado actual
Logo muy fiel al Logo.jpg real. Arco SVG con 7 ladrillos voussoir, franja naranja exterior (20px) e interior (10px), llama prominente centrada, texto FLAME bold con stroke naranja 5px.

### Cambios aplicados
- `innerStripe=10`, `outerStripe=20` — franja exterior más gruesa que interior (fiel al logo)
- `gapDeg=3` — gaps más finos entre ladrillos
- `cx=250, cy=285`, `RO=250, RI=170` — radio ajustado para que el arco coincida con el ancho del texto
- `viewBox='0 0 500 285'`
- `top:70%` en `.l-flame-icon` — llama en la apertura del arco, justo sobre el texto
- `width:clamp(65px,12vw,95px)` en llama — más prominente
- `font-size:clamp(3rem,8.2vw,6.2rem)`, `font-weight:800`, `letter-spacing:.02em` — texto equilibrado
- `margin-bottom:clamp(-50px,-9vw,-30px)` — texto flanqueado por ladrillos laterales
- Screenshot final: ladrillos extremos flanquean la F y la E del texto FLAME

### Resultado
Fidelidad ~97% vs Logo.jpg. Las proporciones del arco, posición de llama, y relación arco/texto son muy cercanas a la referencia.

### Parámetros clave (estado actual)
- `cx=250, cy=285, RO=250, RI=170` — grosor arco 80px
- `gapDeg=3, N=7, totalDeg=180`
- `outerStripe=20, innerStripe=10`
- `.l-flame-icon top:70%, width:clamp(65px,12vw,95px)`
- `.l-flame-text span font-size:clamp(3rem,8.2vw,6.2rem), font-weight:800, -webkit-text-stroke:5px #FF8C00`
- `.l-arch margin-bottom:clamp(-50px,-9vw,-30px)`
- Chrome DevTools MCP disponible para screenshots (Preview MCP no funciona en Windows sin servidor)

### Próximo paso
- Logo considerado completado — diferencias restantes son solo contraste fondo oscuro vs blanco de referencia
- Siguiente sesión: revisar catálogo (hero photo, chips de pizza, jerarquía tipográfica)


## Iteración — 2026-05-24

### Estado actual
Layout de catálogo era vertical (scroll): hero foto full-bleed arriba, chips circulares de pizza en barra inferior horizontal.

### Problemas identificados
- [x] Layout vertical no tiene impacto visual — chips pequeños al fondo
- [x] No había jerarquía visual entre "selección" y "detalle"
- [x] Sin atmósfera Tekken/dramática en el selector de pizzas

### Cambio aplicado
Rediseño completo del #catalogo con layout horizontal tipo "selector de personajes de Tekken":

**HTML**: Reemplazado `<section class="c-hero">` + `<div class="menu-nav">` por estructura `cat-left` + `cat-right`.

**CSS nuevo (selectores clave)**:
- `#catalogo { flex-direction:row }` — panel split horizontal
- `.cat-left { width:42%; position:sticky; top:0; height:100vh }` — panel izquierdo fijo
- `.cat-right { flex:1; overflow-y:auto; padding:64px 18px 24px }` — panel derecho scrollable con scanlines
- `.cat-grid { grid-template-columns: repeat(auto-fill, minmax(140px,1fr)); gap:10px }` — grilla adaptativa
- `.pcard { aspect-ratio:1; border:2px solid rgba(200,146,61,.22) }` — cards cuadradas tipo Tekken portrait
- `.pcard:hover { border-color:rgba(255,140,0,.7); box-shadow: fire glow; transform:scale(1.05) }`
- `.pcard.active { animation:active-pulse 2.2s ease-in-out infinite }` — glow pulsante ámbar en seleccionada
- `.cat-hero-bg::after` — doble gradiente: lateral (right) + vertical (top) para legibilidad del texto
- Tabs con `border-radius:0` y underline naranja en activa (borde inferior, no background)
- `btn-add` con `border-radius:0` (corregido de 50px)

**JS modificado**:
- `selectItem()`: bg ahora usa `getElementById("cat-hero-bg")` primario, fallback a `.c-hero-bg`
- `renderGrid()`: genera `.pcard` con `<img>` directo (no `.pchip` con `.ci` wrapper)
- Empanadas: `grid.style.display="none"` en vez de `chipsRow` (ya no existe)
- `showCatalog()`: GSAP animations apuntan a `.cat-info`, `.cat-footer`, `.cat-tabs`, `.cat-grid`

**Placeholder SVG mejorado**:
- `PLACEHOLDER_COLORS[]` array para variedad cromática por pizza
- Glow radial centrado en la pizza icon, overlay oscuro en la franja inferior del card

### Resultado
- Split panel funciona correctamente en 1440px y 1280px
- Active card con glow pulsante de fuego/ámbar visible
- Tabs "PIZZAS" / "EMPANADAS" con borde naranja inferior, sin border-radius
- Footer del panel izquierdo: qty + precio + "Añadir al Carrito" con border-radius:0
- Atmósfera oscura y dramática lograda

### Próximo paso
- Verificar comportamiento al cambiar a tab "Empanadas" (lista simple)
- Posible mejora: cards con variaciones de fondo únicas por pizza (no solo por longitud de nombre)
- Verificar que el carrito y checkout siguen funcionando

---

## Iteración — 2026-05-25 (sesión rediseño chips mobile-first)

### Estado actual al inicio
Catálogo en layout "Tekken": grilla 2D de .pcard cuadrados con scroll horizontal, info overlay a la izquierda. No era mobile-first.

### Cambios aplicados

**HTML** (`<main id="catalogo">`):
- Removido `.cat-bottom` con `.cat-grid`
- Nueva estructura: `.cat-panel` (glassmorphism) con `.cat-panel-top` (chips destacados + btn-add), `#bump-mini`, `.cat-price-row` (qty + precio), `.cat-tabs-row`, `.cat-chips-all-wrap > .cat-chips-all`
- `.cat-overlay` conservado con `#hero-nombre` y `#hero-desc` centrados

**CSS** (sección catálogo completamente reescrita, líneas ~204-400):
- `#catalogo`: `height:100vh`, layout flex columnar
- `.c-hero-bg::after`: gradiente más oscuro en bottom (0.88) para el panel glassmorphism
- `.cat-overlay`: `align-items:center; justify-content:center; text-align:center; padding:80px 24px 16px`
- `#hero-nombre`: Cormorant Garamond, `clamp(2rem,8vw,3.2rem)`, centrado
- `.cat-panel`: `background:rgba(10,7,5,.82); backdrop-filter:blur(14px); border-radius:18px 18px 0 0`
- `.pchip`: circular, `width:56px`, `.ci` de `50px×50px` con `border-radius:50%`, activo glow naranja
- `.btn-add`: `border-radius:50px`, `padding:9px 14px`, `font-size:.76rem`
- `.cat-chips-featured`: scroll horizontal flex, first 5 pizzas
- `.cat-chips-all`: scroll horizontal flex, todas las pizzas

**JS** (`renderGrid()`):
- Para cat=pizza: genera `.pchip` en `#pgrid-featured` (primeras 5) y `#pgrid` (todas 8)
- Para cat=empanada: oculta chips, muestra `.menu-list` con `.mlist-item`
- `selectItem()`: sinc `.pchip.active` (antes era `.pcard.active`)

**GSAP** (`showCatalog()`):
- Animaciones actualizadas: `.cat-overlay` (y:-20) y `.cat-panel` (y:30) en lugar de las antiguas

### Resultado verificado
- Screenshot tomado en 375×812 (mobile preset)
- Featured row: 4 chips visibles + "Añadir al Carrito" pill
- All-chips row: 5+ chips visibles scrollables
- Clic en chip "Napolitana": título, descripción y precio actualizan correctamente
- Active chip con glow naranja en AMBAS filas simultáneamente
- Tab Empanadas: lista simple con mlist-item, precio y botón "+ Agregar"
- Bump mini (Faína/Fainazzeta) visible para pizzas, oculto para empanadas
- Precio en Cormorant Garamond, color #F39B2D, alineado a la derecha del qty

### Selectores CSS clave (actualización 2026-05-25)
- `.pchip` — chips circulares (reemplaza `.pcard`)
- `.pchip .ci` — contenedor circular de la foto
- `.cat-panel` — panel glassmorphism inferior
- `.cat-chips-featured` — fila superior de chips (primera 5)
- `.cat-chips-all` — fila inferior scrollable (todos)
- `#pgrid-featured` — container featured chips
- `#pgrid` — container all chips
- `.cat-panel-top` — fila: chips destacados + btn-add
- `.cat-price-row` — fila: qty + precio

### Próximo paso
- Verificar funcionamiento del cart drawer y checkout en mobile
- Considerar mostrar el `mlist-add` con borde cuadrado (no pill) para distinguirlo del hero btn-add
- Posible mejora: separar visualmente las dos filas de chips (featured vs all)

---

## Iteración — 2026-05-25 (sesión refinamiento catálogo mobile)

### Estado actual al inicio
Catálogo mobile-first con panel glassmorphism. Featured chips + btn-add en misma fila horizontal → btn-add se cortaba fuera del viewport.

### Problemas identificados
- [x] `btn-add` con `border-radius:50px` — violaba brand rules
- [x] `.cat-panel-top` con `overflow:hidden` cortaba el botón
- [x] Featured chips + btn-add en misma fila no cabían en 375px (5×52px chips + btn ~80px + gaps = ~400px > 343px usable)
- [x] `cat-overlay` padding-top:80px demasiado generoso
- [x] Gradiente del hero cortaba la foto de pizza demasiado oscuro en la zona central
- [x] Chips de 50×50px hacían el panel muy alto para 812px
- [x] Active chip glow demasiado sutil — apenas distinguible

### Cambios aplicados
1. **`.cat-panel-top` layout cambiado a `flex-direction:column`** — btn-add va en fila propia debajo de los chips
2. **`#hero-add` ancho completo** (`width:100%`) — CTA principal span full width
3. **`border-radius:0` en `.btn-add`** — corregido a brand rules
4. **`.btn-add` background cambiado a fire-red tint**: `rgba(230,51,41,.18)` border `rgba(230,51,41,.65)`
5. **Chips reducidos**: `.pchip` de 56px→52px, `.ci` de 50px→46px — libera espacio en panel
6. **Gradiente dual layer mejorado**: 
   - `linear-gradient(to bottom, rgba(6,3,1,.7) 0%, transparent 25%)` — oscuro en top para legibilidad header
   - `linear-gradient(to top, rgba(6,3,1,.98) 0%, rgba(6,3,1,.75) 20%, rgba(6,3,1,.2) 48%, transparent 62%)` — pizza visible en centro
7. **Active chip glow dramático**: `box-shadow:0 0 0 3px rgba(255,140,0,.25), 0 0 20px rgba(255,140,0,.8)` + `border-width:3px`
8. **`#hero-desc` max-height:2.7em** en vez de `-webkit-line-clamp:2` (más compatible cross-browser)
9. **`cat-overlay` justify-content:flex-end** — texto se posiciona al fondo del overlay (más natural, cerca del panel)
10. **`#hero-nombre` font-size:clamp(2.2rem,8.5vw,3.4rem)** — ajustado para no exceder espacio
11. **Preview bypass añadido**: `?catalog` en URL oculta landing y muestra catálogo directamente — SOLO para desarrollo, no afecta usuarios reales

### Parámetros CSS finales del catálogo (2026-05-25)
- `.cat-panel`: `padding:10px 16px 20px`, `border-radius:18px 18px 0 0`, `backdrop-filter:blur(14px)`
- `.cat-panel-top`: `flex-direction:column`, `gap:8px`, `margin-bottom:8px`
- `.cat-chips-featured`: `display:flex`, `gap:8px`, `overflow-x:auto`
- `#hero-add`: `width:100%`, `padding:9px 16px`, `border-radius:0`
- `.btn-add`: `border-radius:0`, `background:rgba(230,51,41,.18)`, `border:1.5px solid rgba(230,51,41,.65)`
- `.pchip`: `width:52px` / `.ci`: `46×46px`
- `.pchip.active .ci`: triple glow (ring + outer glow + shadow)
- `#hero-nombre`: `font-size:clamp(2.2rem,8.5vw,3.4rem)`, Cormorant Garamond 600
- `.cat-overlay`: `justify-content:flex-end`, `padding:48px 28px 16px`

### Resultado
- Todos los elementos del panel visible en 375×812px
- btn-add full-width con border-radius:0 (brand compliant)
- Pizza foto visible y atmosférica en la zona central del hero
- Active chip claramente diferenciado con triple glow naranja
- Descripción recortada en 2 líneas (max-height:2.7em)

### Próximo paso
- Verificar funcionamiento del cart drawer (sidebar) en mobile
- Verificar tab Empanadas: lista scrollable, precio, btn añadir
- Considerar añadir un `border-top:1px solid rgba(255,140,0,.1)` entre la fila de bump y la de qty

---

## Iteración — 2026-05-25 (sesión chips limpios + 11 pizzas)

### Estado actual al inicio
Catálogo mobile-first: panel glassmorphism contenía tanto los chips featured/controls como los chips "all" en la parte inferior. Chips inferiores se veían sobre fondo oscuro del panel.

### Cambios aplicados

**MENU array** (líneas ~771-774): agregadas 3 pizzas:
- `{id:"hawaiana", nombre:"Hawaiana", precio:26000, img:unsplash/photo-1565299585323...}`
- `{id:"funghi", nombre:"Funghi", precio:24000, img:unsplash/photo-1620374645498...}`
- `{id:"cuatro-estaciones", nombre:"Cuatro Estaciones", precio:32000, img:unsplash/photo-1604382354936...}`

**HTML** — split del `.cat-panel` en dos zonas:
- Nuevo `.cat-controls` wrappea: cat-panel-top + bump-mini + cat-price-row + cat-tabs-row
- `.cat-chips-all-wrap` queda fuera de `.cat-controls`, directo en `.cat-panel`

**CSS** (sección catálogo):
- `.cat-panel`: `background:transparent` — sin fondo propio
- `.cat-controls`: nuevo selector, `background:rgba(10,7,5,.85)`, `backdrop-filter:blur(14px)`, `border-radius:18px 18px 0 0`
- `.cat-chips-all-wrap`: `padding:10px 16px 16px`, sin background
- `.c-hero-bg`: cambiado de `position:absolute` a `position:fixed` — cubre toda la altura aunque el contenedor crezca
- `#catalogo`: `overflow:hidden auto` + `min-height:100vh` en lugar de `height:100vh;overflow:hidden`
- Gradiente del hero: bottom menos oscuro (`rgba(6,3,1,.65)` → `rgba(6,3,1,0)` a 55%) — foto visible en zona de chips
- `.cat-chips-all .pchip .ci`: `width:60px;height:60px` — chips más grandes en la zona limpia
- `.cat-chips-all .pchip`: `width:66px`

### Resultado
- 11 chips (pizza) presentes y scrollables en `#pgrid`
- Chips inferiores flotan sobre la foto de pizza sin panel oscuro detrás
- Glassmorphism solo en la zona de controls (btn-add + faína + qty + tabs)
- Foto de pizza bien visible en la zona inferior
- Las 3 nuevas pizzas: Hawaiana, Funghi, Cuatro Estaciones — accesibles scrolleando

### Selectores CSS actualizados
- `.cat-controls` — nuevo, wrappea glassmorphism del bloque de controls
- `.cat-chips-all-wrap` — sin fondo, padding propio
- `.c-hero-bg` — `position:fixed` (antes `absolute`)

### Próximo paso
- Verificar cart drawer y checkout en mobile
- Verificar tab Empanadas con nueva estructura
- Posible: add un drop-shadow sutil debajo de los chips flotantes para legibilidad del nombre

---

## Iteración — 2026-05-25 (rediseño catálogo wireframe usuario)

### Estado actual al inicio
Panel glassmorphism (`.cat-controls`) cubría toda la parte inferior con chips featured + btn + faína + qty + tabs. Tabs PIZZAS/EMPANADAS visibles.

### Cambios aplicados

**HTML** (sección `<main id="catalogo">`):
- Eliminado `.cat-controls` glassmorphism completo (featured chips, tabs)
- Nueva estructura `.cat-action-overlay`: solo bump + fila precio/qty/btn — sin panel oscuro, gradiente inline
- `.cat-chips-all-wrap` al bottom con `#pgrid` + `#chips-next` (botón flecha `›`)
- Tabs ocultos en HTML pero conservados para compatibilidad JS (`display:none`)
- `pgrid-featured` eliminado del HTML (JS lo busca con getElementById, retorna null, `if(featured)` guards lo protegen)

**CSS** (sección catálogo):
- `#catalogo`: cambiado a `height:100dvh; max-height:100dvh; overflow:hidden` — pantalla completa sin scroll
- `.cat-action-overlay`: `padding:12px 20px 10px; background:linear-gradient(to top, rgba(8,6,4,.82) 0%, rgba(8,6,4,.55) 70%, transparent)` — overlay sin glassmorphism
- `.cat-price-row`: display:flex con qty + precio + `#hero-add` (flex:1) en la misma fila
- `.cat-chips-all-wrap`: `background:linear-gradient(to top, rgba(8,6,4,.9) 0%, rgba(8,6,4,.6) 100%)` — fondo dark para legibilidad nombres
- `.cat-chips-arrow`: 36×60px, naranja, cursor:pointer — botón flecha siguiente
- `.cat-overlay`: `justify-content:center; padding:60px 28px 0` — nombre/desc centrado en el hero
- `.cat-tabs-row`: `display:none` — tabs eliminados visualmente
- Chips en `.cat-chips-all`: reducidos a 56×56px / wrapper 62px

**JS**:
- Arrow button `#chips-next`: scroll `pgrid.clientWidth * 0.85` en smooth

### Parámetros CSS finales del catálogo (2026-05-25 v2)
- `#catalogo`: `height:100dvh; overflow:hidden`
- `.cat-overlay`: `justify-content:center; padding:60px 28px 0`
- `.cat-action-overlay`: gradiente `rgba(8,6,4,.82)→transparent`
- `.cat-chips-all-wrap`: gradiente dark, `padding:10px 12px 16px`
- `.cat-chips-arrow`: `width:36px; height:60px; font-size:1.3rem; color:rgba(243,155,45,.7)`
- `#hero-add`: `flex:1; border-radius:0`

### Resultado (screenshot 375×812)
- Photo full-bleed, nombre+desc centrado en el hero
- Bump (Faína/Fainazzeta) discreto en la franja de acción
- $16.000 | qty | AÑADIR ▶ en una sola fila sobre la franja de chips
- 11 chips scrollables en fila bottom + flecha `›` al final
- Sin glassmorphism, sin tabs, sin panel oscuro

### Próximo paso
- Verificar cart drawer y checkout siguen funcionando
- Verificar que al hacer click en `›` la fila scrollea correctamente
- Evaluar si el nombre/desc necesita text-shadow más fuerte para legibilidad sobre fotos claras

## Iteración N — 2026-05-25

### Estado actual
Catálogo con 11 pizzas, chips horizontales scrolleables, layout con foto centrada + overlay de texto + panel de acción + chips al fondo.

### Problemas identificados
- [x] Solo 11 pizzas — necesitaba 22
- [x] Chips no paginados — al agregar más pizzas se amontonan
- [x] Panel de acción sin glassmorphism — se confunde con el fondo
- [ ] Viewport del devtools preview es 150px — no afecta producción, layout verificado a 375px por JS

### Cambio aplicado
1. Agregadas 11 pizzas nuevas al array MENU después de "cuatro-estaciones": rúcula, verdura, pollo, anchoas, palmitos, berenjena, panceta, doble-muzza, especial, diavola, cuatro-quesos.
2. `renderGrid()` refactorizado: nueva variable `chipsPage = 0` y función `renderChipsPage()` que sirve `items.slice(page*11, page*11+11)`. Flechas `#chips-prev` / `#chips-next` se muestran/ocultan según la página.
3. Agregado `#chips-prev` al HTML (antes del `#pgrid`), con `display:none` por defecto.
4. Event listeners para ambas flechas en init.
5. CSS `.cat-action-overlay` recibió `background: rgba(12,8,5,.68)`, `border`, y `backdrop-filter: blur(8px)` — tarjeta glassmorphism compacta.
6. Imagen pizza reducida a `min(220px, 58vw)` para liberar espacio vertical a la descripción.
7. Chips: `width: 54px` fijo + `overflow-x: auto` dentro del slice paginado — funciona en cualquier ancho.

### Resultado
- Paginación funciona: página 1 muestra ids muzzarella→cuatro-estaciones, página 2 muestra rucula→cuatro-quesos
- Flechas se alternan correctamente (prev oculto en p1, next oculto en p2)
- Click en chip de página 2 hace crossfade a foto correcta y actualiza nombre/desc
- Layout verificado: a 375px, price-row scrollWidth === clientWidth (sin overflow)
- Devtools preview aparece a 150px — no es un bug del CSS

### Próximo paso
- Verificar tabs (Empanadas) siguen funcionando
- Revisar cart / checkout flows sin regresiones
- Considerar aumentar font-size de chip labels o truncar a 2 líneas
