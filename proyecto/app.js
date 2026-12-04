"use strict";

// Todo el programa está dentro de esta función.
function iniciar() {

  // Los productos de la tienda.
  const listaProductos = [
    { id: "1", nombre: "Lápiz", categoria: "Escritura", precio: 2.5, stock: 10 },
    { id: "2", nombre: "Bolígrafo", categoria: "Escritura", precio: 3, stock: 10 },
    { id: "3", nombre: "Cuaderno", categoria: "Cuadernos", precio: 12, stock: 8 },
    { id: "4", nombre: "Libreta", categoria: "Cuadernos", precio: 8, stock: 6 },
    { id: "5", nombre: "Borrador", categoria: "Útiles", precio: 1.5, stock: 20 },
    { id: "6", nombre: "Regla", categoria: "Útiles", precio: 4, stock: 12 },
    { id: "7", nombre: "Mochila", categoria: "Útiles", precio: 35, stock: 5 },
    { id: "8", nombre: "Cartuchera", categoria: "Útiles", precio: 18, stock: 7 }
  ];

  // Lo que va cambiando mientras se usa la tienda.
  let miCarrito = [];
  let descuentoActual = 0;
  let codigosUsados = [];

  // Partes de la página que vamos a usar.
  const catalogoHTML = document.getElementById("catalogo");
  const carritoHTML = document.getElementById("carrito");
  const totalHTML = document.getElementById("total");
  const resumenHTML = document.getElementById("resumen");
  const mensajeHTML = document.getElementById("mensaje");
  const buscador = document.getElementById("busqueda");
  const filtroCategoria = document.getElementById("categoria");
  const campoCupon = document.getElementById("cupon");
  const botonCupon = document.getElementById("aplicar-cupon");
  const botonFinalizar = document.getElementById("finalizar");
  const codigoHTML = document.getElementById("codigo-pedido");

  // Muestra un mensaje. "tipo" puede ser "error" u "ok".
  function mostrarMensaje(texto, tipo) {
    mensajeHTML.textContent = texto;
    mensajeHTML.classList.remove("error");
    mensajeHTML.classList.remove("ok");

    if (tipo === "error") {
      mensajeHTML.classList.add("error");
    }

    if (tipo === "ok") {
      mensajeHTML.classList.add("ok");
    }
  }

  // Busca un producto por su id.
  function buscarProducto(id) {
    for (let i = 0; i < listaProductos.length; i++) {
      if (listaProductos[i].id === id) {
        return listaProductos[i];
      }
    }
    return null;
  }

  // Devuelve los productos que coinciden con el texto y la categoría.
  function filtrarProductos(productos, texto, categoria = "todas") {
    const resultado = [];
    const busqueda = texto.trim().toLowerCase();

    for (let i = 0; i < productos.length; i++) {
      const producto = productos[i];
      const nombre = producto.nombre.toLowerCase();
      const mismoNombre = nombre.includes(busqueda);
      const mismaCategoria = categoria === "todas" || producto.categoria === categoria;

      if (mismoNombre && mismaCategoria) {
        resultado.push(producto);
      }
    }

    return resultado;
  }

  // Crea una tarjeta por cada producto.
  function dibujarCatalogo(lista) {
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < lista.length; i++) {
      const producto = lista[i];

      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.dataset.id = producto.id;

      const nombre = document.createElement("h3");
      nombre.textContent = producto.nombre;

      const datos = document.createElement("p");
      datos.textContent = producto.categoria + " - $" + producto.precio.toFixed(2) + " - stock: " + producto.stock;

      const boton = document.createElement("button");
      boton.textContent = "Agregar";
      boton.dataset.accion = "agregar";
      boton.dataset.id = producto.id;

      tarjeta.appendChild(nombre);
      tarjeta.appendChild(datos);
      tarjeta.appendChild(boton);
      fragmento.appendChild(tarjeta);
    }

    catalogoHTML.textContent = "";
    catalogoHTML.appendChild(fragmento);
  }

  // Se ejecuta al escribir o al cambiar la categoría.
  function aplicarFiltro() {
    const lista = filtrarProductos(listaProductos, buscador.value, filtroCategoria.value);
    dibujarCatalogo(lista);

    if (lista.length === 0) {
      mostrarMensaje("No hay productos con esa búsqueda.", "error");
    } else {
      mostrarMensaje("", "");
    }
  }

  // Suma el carrito y aplica el descuento.
  function calcularTotal(carrito, descuento = 0) {
    let suma = 0;

    for (let i = 0; i < carrito.length; i++) {
      const linea = carrito[i];
      const producto = buscarProducto(linea.id);
      suma = suma + producto.precio * linea.cantidad;
    }

    const total = suma - (suma * descuento / 100);
    return total;
  }

  // Muestra las líneas del carrito y el total.
  function dibujarCarrito() {
    carritoHTML.textContent = "";

    for (let i = 0; i < miCarrito.length; i++) {
      const linea = miCarrito[i];
      const producto = buscarProducto(linea.id);

      const fila = document.createElement("div");
      fila.className = "linea";

      const texto = document.createElement("span");
      const subtotal = producto.precio * linea.cantidad;
      texto.textContent = producto.nombre + " x " + linea.cantidad + " = $" + subtotal.toFixed(2);

      const boton = document.createElement("button");
      boton.textContent = "Quitar";
      boton.dataset.accion = "quitar";
      boton.dataset.id = producto.id;

      fila.appendChild(texto);
      fila.appendChild(boton);
      carritoHTML.appendChild(fila);
    }

    const total = calcularTotal(miCarrito, descuentoActual);
    totalHTML.textContent = "Total: $" + total.toFixed(2);
  }

  // Agrega un producto, pero sin pasar el stock.
  function agregarAlCarrito(id) {
    const producto = buscarProducto(id);

    if (producto === null) {
      return;
    }

    let linea = null;

    for (let i = 0; i < miCarrito.length; i++) {
      if (miCarrito[i].id === id) {
        linea = miCarrito[i];
      }
    }

    let cantidad = 0;

    if (linea !== null) {
      cantidad = linea.cantidad;
    }

    if (cantidad >= producto.stock) {
      mostrarMensaje("Ya no hay más " + producto.nombre + ".", "error");
      return;
    }

    if (linea === null) {
      miCarrito.push({ id: id, cantidad: 1 });
    } else {
      linea.cantidad = linea.cantidad + 1;
    }

    mostrarMensaje(producto.nombre + " agregado.", "ok");
    dibujarCarrito();
    dibujarResumen();
  }

  // Quita una unidad. Si queda en 0, se borra la línea.
  function quitarDelCarrito(id) {
    const carritoNuevo = [];

    for (let i = 0; i < miCarrito.length; i++) {
      const linea = miCarrito[i];

      if (linea.id === id) {
        linea.cantidad = linea.cantidad - 1;
      }

      if (linea.cantidad > 0) {
        carritoNuevo.push(linea);
      }
    }

    miCarrito = carritoNuevo;
    dibujarCarrito();
    dibujarResumen();
  }

  // Devuelve el descuento del cupón.
  function descuentoPorCupon(codigo) {
    const codigoLimpio = codigo.trim().toUpperCase();

    switch (codigoLimpio) {
      case "PAPEL10":
        return 10;
      case "ESCOLAR15":
        return 15;
      case "ALEX20":
        return 20;
      default:
        return 0;
    }
  }

  // Revisa el cupón y aplica el descuento.
  function aplicarCupon() {
    const codigo = campoCupon.value.trim();

    if (codigo === "") {
      mostrarMensaje("Escribe un cupón.", "error");
      return;
    }

    const valor = descuentoPorCupon(codigo);

    if (valor === 0) {
      mostrarMensaje("Ese cupón no existe.", "error");
      return;
    }

    descuentoActual = valor;
    mostrarMensaje("Cupón aplicado: " + valor + "% de descuento.", "ok");
    dibujarCarrito();
  }

  // Genera el código, muestra el pedido y vacía el carrito.
  function finalizarPedido() {
    if (miCarrito.length === 0) {
      mostrarMensaje("El carrito está vacío.", "error");
      return;
    }

    let codigo = "";

    do {
      const numero = Math.floor(Math.random() * 9000) + 1000;
      codigo = "PED-" + numero;
    } while (codigosUsados.includes(codigo));

    codigosUsados.push(codigo);
    codigoHTML.textContent = "Tu pedido es: " + codigo;

    while (miCarrito.length > 0) {
      miCarrito.pop();
    }

    descuentoActual = 0;
    campoCupon.value = "";
    mostrarMensaje("Pedido " + codigo + " listo.", "ok");
    dibujarCarrito();
    dibujarResumen();
  }

  // Saca las categorías sin repetirlas.
  function obtenerCategorias() {
    const categorias = [];

    for (let i = 0; i < listaProductos.length; i++) {
      const categoria = listaProductos[i].categoria;

      if (!categorias.includes(categoria)) {
        categorias.push(categoria);
      }
    }

    return categorias;
  }

  // Cuenta las unidades y el dinero de una categoría.
  function calcularCategoria(categoria) {
    let unidades = 0;
    let subtotal = 0;

    for (let i = 0; i < miCarrito.length; i++) {
      const linea = miCarrito[i];
      const producto = buscarProducto(linea.id);

      if (producto.categoria === categoria) {
        unidades = unidades + linea.cantidad;
        subtotal = subtotal + producto.precio * linea.cantidad;
      }
    }

    return { unidades: unidades, subtotal: subtotal };
  }

  // Crea una fila de la tabla.
  function crearFilaResumen(categoria, unidades, subtotal) {
    const fila = document.createElement("tr");

    const celdaCategoria = document.createElement("td");
    celdaCategoria.textContent = categoria;

    const celdaUnidades = document.createElement("td");
    celdaUnidades.textContent = unidades;

    const celdaSubtotal = document.createElement("td");
    celdaSubtotal.textContent = "$" + subtotal.toFixed(2);

    fila.appendChild(celdaCategoria);
    fila.appendChild(celdaUnidades);
    fila.appendChild(celdaSubtotal);
    return fila;
  }

  // Arma la tabla del resumen.
  function dibujarResumen() {
    const categorias = obtenerCategorias();
    const tabla = document.createElement("table");

    const filaTitulos = document.createElement("tr");

    const tituloCategoria = document.createElement("th");
    tituloCategoria.textContent = "Categoría";

    const tituloUnidades = document.createElement("th");
    tituloUnidades.textContent = "Unidades";

    const tituloSubtotal = document.createElement("th");
    tituloSubtotal.textContent = "Subtotal";

    filaTitulos.appendChild(tituloCategoria);
    filaTitulos.appendChild(tituloUnidades);
    filaTitulos.appendChild(tituloSubtotal);
    tabla.appendChild(filaTitulos);

    for (let i = 0; i < categorias.length; i++) {
      const categoria = categorias[i];
      const datos = calcularCategoria(categoria);

      if (datos.unidades > 0) {
        tabla.appendChild(crearFilaResumen(categoria, datos.unidades, datos.subtotal));
      }
    }

    resumenHTML.textContent = "";
    resumenHTML.appendChild(tabla);
  }

  // Un solo escuchador para todos los botones "Agregar".
  catalogoHTML.addEventListener("click", function (evento) {
    if (evento.target.dataset.accion === "agregar") {
      agregarAlCarrito(evento.target.dataset.id);
    }
  });

  // Un solo escuchador para todos los botones "Quitar".
  carritoHTML.addEventListener("click", function (evento) {
    if (evento.target.dataset.accion === "quitar") {
      quitarDelCarrito(evento.target.dataset.id);
    }
  });

  buscador.addEventListener("input", aplicarFiltro);
  filtroCategoria.addEventListener("change", aplicarFiltro);
  botonCupon.addEventListener("click", aplicarCupon);
  botonFinalizar.addEventListener("click", finalizarPedido);

  // Al abrir la página, se muestra todo.
  dibujarCatalogo(listaProductos);
  dibujarCarrito();
  dibujarResumen();
}

// Aquí empieza todo.
iniciar();

