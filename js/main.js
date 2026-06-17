'use strict';

// =====================
// CONSTANTES Y VARIABLES
// =====================
// Cargar proyectos desde LocalStorage si existen
const MAX_PROYECTOS = 100;
const COLOR_PRINCIPAL = '#1565C0';
const MENSAJE_EXITO = 'Proyecto agregado correctamente';
const contarProyectos = () => proyectos.length;

// Cargar proyectos desde LocalStorage si existen
const proyectos = JSON.parse(localStorage.getItem('proyectos')) || [];

// Ejemplo de arrow function (utilidad)
const calcularDias = (inicio, fin) => {
  const fechaInicio = new Date(inicio);
  const fechaFin = new Date(fin);
  return Math.round((fechaFin - fechaInicio) / (1000 * 60 * 60 * 24));
};


// Selección de elementos del DOM
const form = document.getElementById('formProyecto');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const botonesFiltro = document.querySelectorAll('.btn-filtro'); // Botones de filtro

let filtroActual = 'todos'; // Estado inicial del filtro

// =====================
// FUNCIONES
// =====================

// Validar formulario
function validarFormulario() {
  let esValido = true;

  const nog = document.getElementById('nog').value.trim();
  if (nog === '' || isNaN(nog) || parseInt(nog) <= 0) {
    document.getElementById('err-nog').textContent = 'Ingrese un NOG válido';
    esValido = false;
  } else {
    document.getElementById('err-nog').textContent = '';
  }

  const nombre = document.getElementById('nombre').value.trim();
  if (nombre.length < 3) {
    document.getElementById('err-nombre').textContent = 'Mínimo 3 caracteres';
    esValido = false;
  } else {
    document.getElementById('err-nombre').textContent = '';
  }

  return esValido;
}

// Agregar proyecto
function agregarProyecto() {
  const proyecto = {
    nog: document.getElementById('nog').value.trim(),
    nombre: document.getElementById('nombre').value.trim(),
    inicio: document.getElementById('fechaInicio').value,
    fin: document.getElementById('fechaFin').value,
    estado: document.getElementById('estado').value
  };

  proyectos.push(proyecto);

// Guardar en LocalStorage cada vez que se agrega un proyecto
  localStorage.setItem('proyectos', JSON.stringify(proyectos));

  // Mostrar alerta bonita con SweetAlert2
  Swal.fire({
    title: '¡Éxito!',
    text: MENSAJE_EXITO,
    icon: 'success',
    confirmButtonColor: COLOR_PRINCIPAL
  });

  renderizarTabla();
}


// Renderizar tabla con filtro
function renderizarTabla() {
  cuerpoTabla.innerHTML = '';

  // Filtrar proyectos según el estado actual
  const proyectosFiltrados = proyectos.filter(p => {
    if (filtroActual === 'todos') return true;
    return p.estado === filtroActual;
  });

  proyectosFiltrados.forEach((p, i) => {
    let badgeEstado = '';
    if (p.estado === 'planificado') {
      badgeEstado = `<span class="badge-planificado">Planificado</span>`;
    } else if (p.estado === 'ejecucion') {
      badgeEstado = `<span class="badge-ejecucion">En Ejecución</span>`;
    } else if (p.estado === 'finalizado') {
      badgeEstado = `<span class="badge-finalizado">Finalizado</span>`;
    }

    const fila = `
      <tr>
        <td>${i + 1}</td>
        <td>${p.nog}</td>
        <td>${p.nombre}</td>
        <td>${p.inicio}</td>
        <td>${p.fin}</td>
        <td>${badgeEstado}</td>
      </tr>
    `;
    cuerpoTabla.innerHTML += fila;
  });

  if (proyectosFiltrados.length === 0) {
    cuerpoTabla.innerHTML = `<tr><td colspan="6" class="tabla-vacia">No hay proyectos registrados</td></tr>`;
  }
}

// =====================
// EVENTOS
// =====================
form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (validarFormulario()) {
    agregarProyecto();
    form.reset();
  }
});

// Botones de filtro
botonesFiltro.forEach(boton => {
  boton.addEventListener('click', function() {
    // Quitar clase activo de todos
    botonesFiltro.forEach(btn => btn.classList.remove('activo'));
    // Activar el botón actual
    this.classList.add('activo');
    // Cambiar filtro actual
    filtroActual = this.dataset.filtro;
    // Renderizar tabla con nuevo filtro
    renderizarTabla();
  });
});

// Animación con jQuery al cargar la página
$(document).ready(function() {
  $('.encabezado').hide().fadeIn(1000); // Encabezado aparece suavemente
});
