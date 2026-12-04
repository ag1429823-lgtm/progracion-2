# Explicación simple de la mini tienda

Esta explicación es para entender el proyecto sin saber mucho de programación.
La idea es contar qué hace el programa como si fuera una tienda de verdad.

---

## 1. Imagina una tienda de útiles

- En los **estantes** están los productos: lápices, cuadernos, mochilas...
- El cliente toma una **canasta** y va poniendo lo que quiere.
- Al final, el **cajero** suma todo.
- Si el cliente tiene un **cupón**, el cajero hace el descuento.
- Cuando paga, el cajero le da un **número de pedido**.
- Al final se hace un **resumen** de lo que compró.

El programa hace exactamente eso, pero en la pantalla del navegador.

---

## 2. Los tres archivos

| Archivo | Es como... | Para qué sirve |
|---|---|---|
| `index.html` | El esqueleto | Tiene los títulos, los botones y las cajas donde se muestra todo. |
| `estilos.css` | La ropa y los colores | Hace que la página se vea bonita. |
| `app.js` | El cerebro | Dice qué pasa cuando haces clic, escribes o aplicas un cupón. |

Nosotros vamos a explicar sobre todo `app.js`.

---

## 3. Palabras que vas a ver

| Palabra | Qué significa, en simple |
|---|---|
| **Variable** | Una caja con un nombre donde guardas algo. Ejemplo: `miCarrito`. |
| **Función** | Una receta con un nombre. Le pides que haga algo y ella lo hace. |
| **Arreglo** | Una lista ordenada. Ejemplo: la lista de productos. |
| **Objeto** | Una ficha con varios datos. Ejemplo: un producto con nombre, precio y stock. |
| **Condición (`if`)** | Pregunta: “si pasa esto, haz aquello”. |
| **Ciclo (`for`, `while`)** | Repetir algo varias veces. |
| **Evento** | Algo que hace el usuario: un clic, escribir, cambiar una opción. |

---

## 4. El viaje de una compra

### Paso 1: se abre la página

El archivo `index.html` carga `app.js`. Al final del archivo está:

```js
iniciar();
```

Eso llama a la función `iniciar()`, que es como **abrir la tienda**. Ahí adentro está todo el programa.

### Paso 2: se muestran los productos

Arriba de todo está la lista de productos:

```js
const listaProductos = [
  { id: "1", nombre: "Lápiz", categoria: "Escritura", precio: 2.5, stock: 10 },
  ...
];
```

Es como tener los productos en el estante. Después, `dibujarCatalogo()` agarra esa lista y crea una tarjeta para cada producto con `createElement`.

### Paso 3: el cliente busca

Cuando el cliente escribe en el buscador, se ejecuta `filtrarProductos()`. Esa función revisa el nombre de cada producto y se queda solo con los que coinciden con lo que escribió.

- `trim()` quita los espacios de sobra.
- `toLowerCase()` pone todo en minúsculas para que “Lápiz” y “lápiz” cuenten igual.
- `includes()` revisa si el nombre contiene el texto buscado.

Si no encuentra nada, muestra el mensaje: “No hay productos con esa búsqueda.”

### Paso 4: el cliente agrega al carrito

Cuando hace clic en **Agregar**, se ejecuta `agregarAlCarrito(id)`.

1. Busca el producto con `buscarProducto(id)`.
2. Revisa si la cantidad que ya tiene es menor que el stock.
3. Si ya no hay, muestra “Ya no hay más...”.
4. Si sí hay, lo guarda en `miCarrito`.
5. Vuelve a dibujar el carrito y el resumen.

`miCarrito` es la canasta. Cada línea guarda dos cosas: el `id` del producto y la `cantidad`.

### Paso 5: el cliente quita algo

`quitarDelCarrito(id)` baja la cantidad en 1. Si la cantidad llega a 0, esa línea desaparece de la canasta.

Para que se entienda fácil: se arma una **lista nueva** sin las líneas que quedaron en 0.

### Paso 6: se calcula el total

`calcularTotal(carrito, descuento = 0)` recorre la canasta, multiplica el precio por la cantidad y suma todo. Al final aplica el descuento.

El `descuento = 0` significa: “si no me dicen descuento, usa 0”.

### Paso 7: el cliente aplica un cupón

`descuentoPorCupon(codigo)` revisa el cupón con un `switch`:

- `PAPEL10` → 10 %
- `ESCOLAR15` → 15 %
- `ALEX20` → 20 %
- cualquier otro → 0

`aplicarCupon()` limpia el texto, revisa si está vacío o si no existe, y si es válido guarda el descuento y actualiza el total.

### Paso 8: el cliente finaliza el pedido

`finalizarPedido()` hace tres cosas:

1. Si el carrito está vacío, muestra un error.
2. Genera un código como `PED-4839` con `Math.random`.
3. Vacía la canasta con un ciclo `while`.

El `do...while` sirve para repetir la creación del código hasta que salga uno que **no se haya usado antes**. Los códigos usados se guardan en `codigosUsados`.

### Paso 9: se muestra el resumen

`dibujarResumen()` crea una tabla con `createElement`. Por cada categoría llama a `calcularCategoria()`, que recorre el carrito y cuenta:

- cuántas unidades hay de esa categoría;
- cuánto dinero suman.

Así se usan **ciclos anidados**: uno por categoría y, dentro, otro por cada línea del carrito.

---

## 5. Qué hace cada función

| Función | En palabras simples |
|---|---|
| `iniciar()` | Abre la tienda y llama a todo lo demás. |
| `mostrarMensaje()` | Pone un texto abajo, en rojo si es error y en verde si salió bien. |
| `buscarProducto()` | Busca un producto por su número de identificación. |
| `filtrarProductos()` | Devuelve solo los productos que coinciden con la búsqueda. |
| `dibujarCatalogo()` | Crea las tarjetas de los productos en la pantalla. |
| `aplicarFiltro()` | Se ejecuta al escribir o cambiar la categoría. |
| `calcularTotal()` | Suma todo el carrito y aplica el descuento. |
| `dibujarCarrito()` | Muestra las líneas del carrito y el total. |
| `agregarAlCarrito()` | Mete un producto a la canasta, sin pasarse del stock. |
| `quitarDelCarrito()` | Saca una unidad de la canasta. |
| `descuentoPorCupon()` | Dice cuánto descuento da cada cupón. |
| `aplicarCupon()` | Revisa el cupón y aplica el descuento. |
| `finalizarPedido()` | Genera el código, muestra el pedido y vacía la canasta. |
| `obtenerCategorias()` | Saca la lista de categorías sin repetirlas. |
| `calcularCategoria()` | Cuenta unidades y dinero de una categoría. |
| `crearFilaResumen()` | Crea una fila de la tabla del resumen. |
| `dibujarResumen()` | Arma toda la tabla del resumen. |

---

## 6. Las partes que pide el profe

| Lo que pide | Dónde está |
|---|---|
| 8 productos y 3 categorías | `listaProductos` |
| Tarjetas con `createElement` y `DocumentFragment` | `dibujarCatalogo()` |
| Búsqueda con `trim`, `toLowerCase` e `includes` | `filtrarProductos()` |
| Carrito con Agregar y Quitar | `agregarAlCarrito()` y `quitarDelCarrito()` |
| No pasarse del stock | `agregarAlCarrito()` |
| Total con `calcularTotal(carrito, descuento = 0)` | `calcularTotal()` |
| Cupones con `switch` | `descuentoPorCupon()` |
| Código de pedido con `Math.random`, `do...while` y `while` | `finalizarPedido()` |
| Resumen con ciclos anidados | `dibujarResumen()` y `calcularCategoria()` |
| Mensajes con clases `error` y `ok` | `mostrarMensaje()` |

---

## 7. Las reglas técnicas, explicadas fácil

| Regla | Qué significa |
|---|---|
| `"use strict"` | Le pide a JavaScript que sea estricto y avise de errores. |
| `defer` | Espera a que el HTML esté listo antes de ejecutar `app.js`. |
| Todo dentro de `iniciar()` | Las variables viven ahí adentro y no se mezclan con otras páginas. |
| `textContent` | Escribe texto normal, sin interpretar HTML. Es más seguro. |
| Máximo 3 niveles de sangría | El código no se mete demasiado hacia la derecha; así se lee mejor. |
| Sin errores en consola | Al abrir `F12` no debe haber nada en rojo. |

---

## 8. Cómo contarlo sin memorizar

No leas el código línea por línea. Cuenta la historia:

> “El cliente entra, ve los productos, busca, agrega a la canasta, aplica un cupón, paga y recibe un número de pedido. Cada parte de esa historia es una función.”

Si el profe pregunta por una parte, abre `app.js` y muestra solo esa función. No necesitas explicar todo el archivo de una vez.

---

## 9. Prueba rápida antes de presentar

1. Abre la página y cuenta las 8 tarjetas.
2. Busca `cuaderno`.
3. Agrega un lápiz y un cuaderno.
4. Quita un producto.
5. Aplica `PAPEL10`.
6. Escribe un cupón falso.
7. Finaliza el pedido y mira el código.
8. Intenta finalizar otra vez con el carrito vacío.
9. Abre `F12` y revisa que no haya errores en rojo.
