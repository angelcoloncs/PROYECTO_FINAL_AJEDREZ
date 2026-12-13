/* Cada elemento modal por el id */
const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalTexto = document.getElementById('modal-texto');
const botonCerrar = document.querySelector('.cerrar');

/* Todas las imagenes */
const imagenes = document.querySelectorAll('#piezas .tarjeta img');

/* Para que detecte al hacer clic */
imagenes.forEach(function (imagen) {
  imagen.addEventListener('click', function () {
    const tarjeta = imagen.closest('.tarjeta');
    const nombre = tarjeta.querySelector('h3').textContent;
    const movimiento = tarjeta.querySelector('details p').textContent;

    modalTitulo.textContent = nombre;
    modalTexto.textContent = movimiento;
    modal.style.display = 'flex';
  });
});

/* Cerrar con la × */
botonCerrar.addEventListener('click', function () {
  modal.style.display = 'none';
});

/* Cerrar al hacer clic en el fondo oscuro */
modal.addEventListener('click', function (evento) {
  if (evento.target === modal) {
    modal.style.display = 'none';
  }
});