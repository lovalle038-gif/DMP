'use strict'; // Activa modo estricto

// =====================
// LECTURA DE PROYECTOS
// =====================
// Aquí asumimos que los proyectos se guardan en LocalStorage desde main.js.
// Si aún no lo tienes, luego te muestro cómo hacerlo.
// Si no hay nada en LocalStorage, usamos un array vacío.
const proyectos = JSON.parse(localStorage.getItem('proyectos')) || [];

// =====================
// SELECCIÓN DE ELEMENTOS
// =====================
const totalProyectosEl = document.getElementById('totalProyectos');
const promedioDuracionEl = document.getElementById('promedioDuracion');
const enEjecucionEl = document.getElementById('enEjecucion');
const finalizadosEl = document.getElementById('finalizados');
const barraAvanceEl = document.getElementById('barraAvance');

// =====================
// FUNCIONES DE REPORTE
// =====================

// Calcular días de duración de un proyecto
function calcularDuracion(inicio, fin) {
  const fechaInicio = new Date(inicio);
  const fechaFin = new Date(fin);
  const diferencia = fechaFin - fechaInicio;
  return Math.round(diferencia / (1000 * 60 * 60 * 24)); // días
}

// Generar estadísticas
function generarReportes() {
  const total = proyectos.length;
  let sumaDuraciones = 0;
  let enEjecucion = 0;
  let finalizados = 0;

  proyectos.forEach(p => {
    // Duración acumulada
    sumaDuraciones += calcularDuracion(p.inicio, p.fin);

    // Contar estados
    if (p.estado === 'ejecucion') enEjecucion++;
    if (p.estado === 'finalizado') finalizados++;
  });

  // Promedio de duración
  const promedio = total > 0 ? Math.round(sumaDuraciones / total) : 0;

  // Avance general (finalizados / total)
  const avance = total > 0 ? Math.round((finalizados / total) * 100) : 0;

  // =====================
  // ACTUALIZAR EN PÁGINA
  // =====================
  totalProyectosEl.textContent = total;
  promedioDuracionEl.textContent = promedio;
  enEjecucionEl.textContent = enEjecucion;
  finalizadosEl.textContent = finalizados;
  barraAvanceEl.style.width = avance + '%';
}

// =====================
// EJECUCIÓN
// =====================
generarReportes();
