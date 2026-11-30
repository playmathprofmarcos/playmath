/* PlayMath · progreso guardado solo en este dispositivo (sin cuentas ni datos personales). */
(function () {
  'use strict';
  var CLAVE = 'playmath.progreso.v1';

  function leer() {
    try {
      var datos = JSON.parse(window.localStorage.getItem(CLAVE) || 'null');
      if (datos && typeof datos === 'object' && datos.temas) return datos;
    } catch (e) { /* almacenamiento no disponible: se sigue sin progreso */ }
    return { temas: {}, ultimo: null };
  }

  function borrar() {
    try { window.localStorage.removeItem(CLAVE); } catch (e) { /* nada que borrar */ }
  }

  window.PlayMath = { leerProgreso: leer, borrarProgreso: borrar };

  var NOMBRES = { bronce: 'Bronce', plata: 'Plata', oro: 'Oro' };

  document.addEventListener('DOMContentLoaded', function () {
    var datos = leer();

    // Inicio: «Sigue donde te quedaste»
    var continuar = document.getElementById('continuar');
    if (continuar && datos.ultimo && datos.ultimo.url && datos.ultimo.titulo) {
      var enlace = continuar.querySelector('a');
      enlace.href = datos.ultimo.url;
      enlace.textContent = datos.ultimo.titulo;
      continuar.hidden = false;
    }

    // Mi progreso
    var lista = document.getElementById('progreso-lista');
    var vacio = document.getElementById('progreso-vacio');
    if (lista && vacio) {
      var ids = Object.keys(datos.temas);
      if (ids.length === 0) {
        vacio.hidden = false;
      } else {
        var ul = lista.querySelector('ul');
        ids.forEach(function (id) {
          var tema = datos.temas[id] || {};
          var li = document.createElement('li');
          li.className = 'tema';
          var titulo = document.createElement('span');
          titulo.className = 'titulo-playmath';
          titulo.textContent = tema.titulo || id;
          li.appendChild(titulo);
          var med = document.createElement('span');
          med.className = 'nombre-formal';
          var ganadas = ['bronce', 'plata', 'oro'].filter(function (m) { return tema.medallas && tema.medallas[m]; })
            .map(function (m) { return NOMBRES[m]; });
          med.textContent = ganadas.length ? 'Medallas: ' + ganadas.join(', ') : 'Tema visto, aún sin medallas';
          li.appendChild(med);
          ul.appendChild(li);
        });
        lista.hidden = false;
      }

      var boton = document.getElementById('borrar-progreso');
      var confirmar = document.getElementById('confirmar-borrado');
      if (boton && confirmar) {
        boton.addEventListener('click', function () { confirmar.hidden = false; boton.hidden = true; });
        confirmar.querySelector('[data-accion="si"]').addEventListener('click', function () {
          borrar();
          window.location.reload();
        });
        confirmar.querySelector('[data-accion="no"]').addEventListener('click', function () {
          confirmar.hidden = true; boton.hidden = false;
        });
      }
    }
  });
})();
