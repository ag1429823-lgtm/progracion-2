let numero = 0;

function cambiar(delta) {
  numero = Math.max(0, numero + delta);
  document.getElementById('numero').textContent = numero;
}

function alternarTema() {
  return document.body.classList.toggle('oscuro');
}

function mostrarOcultar(id) {
  const elemento = document.getElementById(id);
  if (!elemento) return null;
  elemento.hidden = !elemento.hidden;
  return !elemento.hidden;
}

document.getElementById('sumar').addEventListener('click', () => cambiar(1));
document.getElementById('restar').addEventListener('click', () => cambiar(-1));
document.getElementById('tema').addEventListener('click', alternarTema);
document.getElementById('detalle-btn').addEventListener('click', () => mostrarOcultar('detalle'));
