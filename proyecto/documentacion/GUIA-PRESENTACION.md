# Guía de presentación — Mini tienda

Proyecto final de Programación 2 · Papelería Alex

---

## 1. Antes de empezar

- Abre la carpeta `proyecto_minitienda` en VS Code.
- Abre `index.html` con Live Server.
- Deja VS Code abierto en `app.js`.
- Cierra la consola del navegador al inicio; la abres al final.
- Aumenta el zoom del navegador con `Ctrl + +` para que se vea bien en el proyector.

### Cómo correrla

1. Clic derecho sobre `index.html`.
2. Elige **Open with Live Server**.
3. Se abre el navegador en `http://127.0.0.1:5500/index.html`.

Si Live Server no responde:

1. `Ctrl + Shift + P` → **Reload Window**.
2. Vuelve a abrir la carpeta y prueba otra vez.
3. Plan B: doble clic en `index.html`. Funciona igual, solo que no se recarga solo.

---

## 2. Guion de 8 a 10 minutos

### 0:00 – 0:45 · Presentación

> “Somos [nombre] y [nombre]. Nuestra tienda es una papelería. Está hecha con HTML, CSS y JavaScript puros, sin librerías ni internet. Los archivos son `index.html`, `estilos.css` y `app.js`.”

### 0:45 – 1:30 · Catálogo

Muestra las 8 tarjetas.

> “Tenemos 8 productos en 3 categorías: Escritura, Cuadernos y Útiles. Cada producto es un objeto con id, nombre, categoría, precio y stock. Las tarjetas se crean con `createElement` y un `DocumentFragment`, y cada una guarda su `data-id`.”

### 1:30 – 2:30 · Búsqueda y filtro

1. Escribe `cuaderno`.
2. Borra y elige **Cuadernos**.
3. Escribe `zzz` para provocar el mensaje de error.

> “La función `filtrarProductos` recibe el arreglo, el texto y la categoría. Usa `trim`, `toLowerCase` e `includes` para comparar. Si no hay resultados, aparece un mensaje.”

### 2:30 – 4:30 · Carrito y stock

1. Agrega **Lápiz** dos veces y **Cuaderno** una vez.
2. Muestra las líneas: producto, cantidad y subtotal.
3. Quita un Lápiz.
4. Haz clic en Lápiz hasta llegar a 10 (su stock) y una vez más.

> “Cada línea muestra producto, cantidad y subtotal. El total se calcula con `calcularTotal`. El carrito nunca pasa del stock: si se intenta, sale un mensaje de error. Agregar y Quitar usan delegación de eventos: un solo escuchador en el catálogo y otro en el carrito leen `data-accion` y `data-id`.”

### 4:30 – 5:30 · Cupones

1. Escribe `PAPEL10` → mensaje verde y total con 10 % menos.
2. Escribe `NOEXISTE` → mensaje rojo.
3. Deja el campo vacío y pulsa Aplicar → mensaje de error.

> “El código se limpia con `trim` y se pasa a mayúsculas. `descuentoPorCupon` usa un `switch` con tres cupones y un `default` que devuelve 0.”

### 5:30 – 7:00 · Código de pedido

1. Con productos en el carrito, pulsa **Finalizar pedido**.
2. Muestra el código `PED-####` y que el carrito quedó vacío.
3. Agrega otro producto y finaliza otra vez: el código debe ser distinto.
4. Pulsa Finalizar con el carrito vacío: mensaje de error.

> “El código se genera con `Math.random` y un `do...while` que repite si el código ya existe. Al finalizar, el carrito se vacía con un ciclo `while`.”

### 7:00 – 8:00 · Resumen por categoría

Agrega productos de dos categorías distintas y muestra la tabla.

> “La tabla se genera con `createElement`. Por cada categoría se llama a `calcularCategoria`, que recorre el carrito; así hay ciclos anidados: uno por categoría y, dentro, otro por cada línea. Muestra unidades y subtotal por categoría.”

### 8:00 – 9:00 · Consola y código

Abre `F12` → **Console** y muestra que no hay errores.

> “El script se carga con `defer`, empieza con `use strict` y todo vive dentro de `iniciar()`. Todo el texto entra con `textContent`, nunca con `innerHTML`.”

Luego abre `app.js` y explica una función corta, por ejemplo `descuentoPorCupon` o `finalizarPedido`.

### 9:00 – 10:00 · Cierre

> “Lo más difícil fue controlar el stock y los códigos repetidos; lo resolvimos comparando la cantidad con el stock y usando un `do...while` con un arreglo de códigos usados.”

Quedan unos segundos para preguntas.

---

## 3. Preguntas que puede hacer el profe

| Pregunta | Respuesta corta |
|---|---|
| ¿Por qué no usas `innerHTML`? | Porque el profe lo prohíbe y `textContent` evita que el navegador interprete HTML. |
| ¿Dónde está `"use strict"`? | Primera línea de `app.js`. |
| ¿Dónde está el `defer`? | En `index.html`, al cargar `app.js`. |
| ¿Cómo evitas pasarte del stock? | En `agregarAlCarrito` se compara `cantidad >= producto.stock` antes de sumar. |
| ¿Cómo garantizas códigos únicos? | Con el arreglo `codigosUsados`, `Math.random` y un `do...while` con `includes`. |
| ¿Dónde están los ciclos anidados? | En `dibujarResumen`: recorre categorías y dentro recorre el carrito. |
| ¿Qué es delegación de eventos? | Poner un solo escuchador en el contenedor y revisar `evento.target`, en vez de un escuchador por botón. |

---

## 4. Cambios en vivo que suele pedir

### Agregar un cupón nuevo

En `app.js`, dentro de `descuentoPorCupon`, agrega antes de `default`:

```js
case "NUEVO25":
  return 25;
```

Luego escribe `NUEVO25` en el campo y pulsa Aplicar.

### Agregar un producto nuevo

Añade un objeto al arreglo `inventario`:

```js
{ id: 9, nombre: "Tijeras", categoria: "Útiles", precio: 6, stock: 9 },
```

Recarga la página y aparece.

---

## 5. Cupones disponibles

| Cupón | Descuento |
|---|---|
| `PAPEL10` | 10 % |
| `ESCOLAR15` | 15 % |
| `ALEX20` | 20 % |

---

## 6. Lista de verificación antes de presentar

- [ ] Live Server abre la página.
- [ ] La consola no muestra errores en rojo.
- [ ] Se ven las 8 tarjetas.
- [ ] La búsqueda y el filtro funcionan.
- [ ] El carrito suma, resta y respeta el stock.
- [ ] `PAPEL10` aplica el descuento y `NOEXISTE` da error.
- [ ] Finalizar genera un código y vacía el carrito.
- [ ] El resumen muestra unidades y subtotal por categoría.
- [ ] Ambos integrantes saben explicar al menos dos funciones.
