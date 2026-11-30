/* PlayMath · página de tema: Reto 10 s y Practica.
   El progreso se guarda solo en este dispositivo (localStorage), sin cuentas. */
(function () {
  'use strict';
  var nodoDatos = document.getElementById('datos-tema');
  if (!nodoDatos) return;
  var datos = JSON.parse(nodoDatos.textContent);
  var CLAVE = 'playmath.progreso.v1';
  var NIVELES = { bronce: 'Bronce', plata: 'Plata', oro: 'Oro' };
  var ORDEN = ['bronce', 'plata', 'oro'];
  var MINIMO = 8;

  function leer() {
    try {
      var d = JSON.parse(window.localStorage.getItem(CLAVE) || 'null');
      if (d && typeof d === 'object' && d.temas) return d;
    } catch (e) { /* sin almacenamiento */ }
    return { temas: {}, ultimo: null };
  }
  function guardar(d) {
    try { window.localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) { /* sin almacenamiento */ }
  }
  function estadoTema() {
    var d = leer();
    var t = d.temas[datos.tema.id] || {};
    t.titulo = datos.tema.titulo;
    t.medallas = t.medallas || {};
    d.temas[datos.tema.id] = t;
    return { todo: d, tema: t };
  }
  function barajar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function el(etiqueta, clase, html) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function boton(texto, clase) {
    var b = el('button', 'boton ' + (clase || 'boton-principal'));
    b.type = 'button';
    b.textContent = texto;
    return b;
  }

  // Registrar la visita
  (function () {
    var e = estadoTema();
    e.tema.visto = true;
    e.todo.ultimo = { url: datos.tema.url, titulo: datos.tema.titulo };
    guardar(e.todo);
  })();

  // ---------- Reto 10 s ----------
  var cajaReto = document.getElementById('reto-juego');
  if (cajaReto) {
    var TOTAL_RETOS = datos.retos.length;
    var MINIMO_RETO = TOTAL_RETOS - 1;
    var ordenRetos, posReto, logrados;
    var reloj = null;

    var inicio = function () {
      cajaReto.innerHTML = '';
      cajaReto.appendChild(el('p', 'reto-intro', 'Son <strong>' + TOTAL_RETOS + ' retos</strong>. Tienes <strong>10 segundos</strong> para responder cada uno. Logras el reto si aciertas ' + MINIMO_RETO + ' de ' + TOTAL_RETOS + ' a tiempo. ¿Listo?'));
      var b = boton('Empezar reto');
      b.addEventListener('click', empezar);
      cajaReto.appendChild(b);
    };

    var empezar = function () {
      ordenRetos = barajar(datos.retos.map(function (_, i) { return i; }));
      posReto = 0;
      logrados = 0;
      mostrarReto();
    };

    var finalReto = function () {
      clearInterval(reloj);
      cajaReto.innerHTML = '';
      var exito = logrados >= MINIMO_RETO;
      var caja = el('div', 'resultado' + (exito ? ' resultado-ganado' : ''));
      if (exito) {
        var img = el('img', 'celebracion');
        img.src = datos.celebracion.reto;
        img.alt = 'El leoncito de PlayMath celebra junto a un reloj con un visto: reto logrado';
        img.width = 440; img.height = 300;
        caja.appendChild(img);
      }
      var titulo = el('h3', '', exito ? '¡Reto logrado!' : '¡Intenta hasta lograrlo, tú puedes!');
      titulo.tabIndex = -1;
      caja.appendChild(titulo);
      caja.appendChild(el('p', 'reto-puntaje', 'Acertaste <strong>' + logrados + ' de ' + TOTAL_RETOS + '</strong> a tiempo.'));
      caja.appendChild(el('p', '', exito
        ? 'Ya calentaste motores. Ahora aprende el tema paso a paso.'
        : 'Necesitas ' + MINIMO_RETO + ' de ' + TOTAL_RETOS + ' para lograr el reto. Puedes jugar otra vez o repasar en Aprende.'));
      var acc = el('div', 'botones');
      var ir = el('a', 'boton ' + (exito ? 'boton-principal' : 'boton-secundario'), 'Ir a Aprende');
      ir.href = '#aprende';
      var otra = boton('Jugar otra vez', exito ? 'boton-secundario' : 'boton-principal');
      otra.addEventListener('click', empezar);
      if (exito) { acc.appendChild(ir); acc.appendChild(otra); } else { acc.appendChild(otra); acc.appendChild(ir); }
      caja.appendChild(acc);
      cajaReto.appendChild(caja);
      titulo.focus();
    };

    var mostrarReto = function () {
      var r = datos.retos[ordenRetos[posReto]];
      posReto++;
      cajaReto.innerHTML = '';
      var marcador = el('p', 'reto-cuenta', 'Reto ' + posReto + ' de ' + TOTAL_RETOS + ' · Logrados: ' + logrados);
      cajaReto.appendChild(marcador);
      var tiempo = el('div', 'reto-tiempo');
      var barra = el('div', 'barra-tiempo'); var relleno = el('span');
      barra.appendChild(relleno);
      var cuenta = el('span', 'cuenta', '10 s');
      tiempo.appendChild(barra); tiempo.appendChild(cuenta);
      cajaReto.appendChild(tiempo);
      cajaReto.appendChild(el('p', 'reto-pregunta', r.pregunta));
      var lista = el('div', 'opciones');
      var aviso = el('p', 'retro', '');
      aviso.setAttribute('aria-live', 'polite');
      var respondido = false;
      var aTiempo = true;
      r.opciones.forEach(function (op, i) {
        var b = el('button', 'boton-opcion');
        b.type = 'button';
        b.textContent = op;
        b.addEventListener('click', function () {
          if (respondido) return;
          respondido = true;
          clearInterval(reloj);
          var botones = lista.querySelectorAll('button');
          botones.forEach(function (x, k) { x.disabled = true; if (k === r.correcta) x.classList.add('bien'); });
          var ok = i === r.correcta;
          if (ok && aTiempo) logrados++;
          marcador.textContent = 'Reto ' + posReto + ' de ' + TOTAL_RETOS + ' · Logrados: ' + logrados;
          if (!ok) b.classList.add('mal');
          aviso.className = 'retro ' + (ok ? 'retro-bien' : 'retro-mal');
          aviso.innerHTML = (ok ? (aTiempo ? '<strong>¡Correcto y a tiempo!</strong> ' : '<strong>¡Correcto!</strong> ') : '<strong>Esta vez no.</strong> ') + r.explicacion;
          var ultimo = posReto >= TOTAL_RETOS;
          var otro = boton(ultimo ? 'Ver mi resultado' : 'Siguiente reto');
          otro.addEventListener('click', ultimo ? finalReto : mostrarReto);
          cajaReto.appendChild(otro);
          otro.focus();
        });
        lista.appendChild(b);
      });
      cajaReto.appendChild(lista);
      cajaReto.appendChild(aviso);
      var t0 = Date.now();
      clearInterval(reloj);
      reloj = setInterval(function () {
        var resta = Math.max(0, 10000 - (Date.now() - t0));
        relleno.style.width = (resta / 100) + '%';
        cuenta.textContent = Math.ceil(resta / 1000) + ' s';
        if (resta <= 0) {
          clearInterval(reloj);
          aTiempo = false;
          tiempo.classList.add('fin');
          cuenta.textContent = '0 s';
          if (!respondido) aviso.innerHTML = '<strong>¡Se acabó el tiempo!</strong> Puedes seguir pensando y elegir tu respuesta.';
        }
      }, 100);
      var primero = lista.querySelector('button');
      if (primero) primero.focus();
    };
    inicio();
  }

  // ---------- Practica ----------
  var cajaPractica = document.getElementById('practica-juego');
  if (cajaPractica) {
    var mostrarNiveles = function (mensaje) {
      var e = estadoTema();
      cajaPractica.innerHTML = '';
      if (mensaje) cajaPractica.appendChild(mensaje);
      var grid = el('div', 'niveles');
      ORDEN.forEach(function (nivel) {
        var ganada = !!e.tema.medallas[nivel];
        var tarjeta = el('div', 'nivel nivel-' + nivel + (ganada ? ' ganada' : ''));
        tarjeta.appendChild(el('div', 'nivel-medalla', datos.medallas[nivel]));
        tarjeta.appendChild(el('h3', '', NIVELES[nivel]));
        tarjeta.appendChild(el('p', '', datos.descripcionNiveles[nivel]));
        tarjeta.appendChild(el('p', 'nivel-estado', ganada ? 'Medalla ganada' : 'Medalla por ganar'));
        var b = boton(ganada ? 'Practicar otra vez' : 'Empezar', ganada ? 'boton-secundario' : 'boton-principal');
        b.addEventListener('click', function () { jugar(nivel); });
        tarjeta.appendChild(b);
        grid.appendChild(tarjeta);
      });
      cajaPractica.appendChild(grid);
    };

    var jugar = function (nivel) {
      var preguntas = barajar(datos.practica[nivel]);
      var i = 0, aciertos = 0;
      var mostrar = function () {
        var q = preguntas[i];
        var intento = 1;
        cajaPractica.innerHTML = '';
        var cab = el('div', 'practica-cabecera');
        cab.appendChild(el('span', 'practica-nivel nivel-' + nivel, 'Nivel ' + NIVELES[nivel]));
        cab.appendChild(el('span', 'practica-cuenta', 'Pregunta ' + (i + 1) + ' de ' + preguntas.length + ' · Aciertos: ' + aciertos));
        cajaPractica.appendChild(cab);
        var barra = el('div', 'barra-avance'); var r = el('span'); r.style.width = (i / preguntas.length * 100) + '%';
        barra.appendChild(r); cajaPractica.appendChild(barra);
        var tarjeta = el('div', 'pregunta-caja');
        var enun = el('p', 'pregunta-enunciado', q.enunciado);
        enun.id = 'enunciado-actual';
        tarjeta.appendChild(enun);
        var retro = el('div', 'retro');
        retro.setAttribute('aria-live', 'polite');
        var acciones = el('div', 'botones');
        var terminar = function (ok) {
          if (ok && intento === 1) aciertos++;
          var sig = boton(i + 1 < preguntas.length ? 'Siguiente pregunta' : 'Ver resultado');
          sig.addEventListener('click', function () { i++; if (i < preguntas.length) mostrar(); else final(); });
          acciones.innerHTML = '';
          acciones.appendChild(sig);
          sig.focus();
        };
        var corregir = function (ok, marcar) {
          if (ok) {
            retro.className = 'retro retro-bien';
            retro.innerHTML = '<strong>' + (intento === 1 ? '¡Correcto!' : '¡Bien! Lo lograste con la pista.') + '</strong> ' + q.solucion;
            if (marcar) marcar(true);
            terminar(true);
          } else if (intento === 1) {
            intento = 2;
            retro.className = 'retro retro-pista';
            retro.innerHTML = '<strong>Casi.</strong> Pista: ' + q.pista + ' Inténtalo otra vez.';
            if (marcar) marcar(false);
          } else {
            retro.className = 'retro retro-mal';
            retro.innerHTML = '<strong>Revisa la solución:</strong> ' + q.solucion;
            if (marcar) marcar(false, true);
            terminar(false);
          }
        };
        if (q.tipo === 'opcion') {
          var lista = el('div', 'opciones');
          barajar(q.opciones.map(function (o, k) { return { texto: o, ok: k === 0 }; })).forEach(function (op) {
            var b = el('button', 'boton-opcion');
            b.type = 'button';
            b.textContent = op.texto;
            b.addEventListener('click', function () {
              corregir(op.ok, function (ok, fin) {
                if (ok || fin) {
                  lista.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
                  lista.querySelectorAll('button').forEach(function (x) { if (x.dataset.ok === '1') x.classList.add('bien'); });
                }
                if (!ok) { b.classList.add('mal'); b.disabled = true; }
              });
            });
            b.dataset.ok = op.ok ? '1' : '0';
            lista.appendChild(b);
          });
          tarjeta.appendChild(lista);
        } else {
          var fila = el('div', 'fila-respuesta');
          var etiqueta = el('label', '', 'Tu respuesta');
          etiqueta.setAttribute('for', 'respuesta-num');
          var campo = el('input');
          campo.id = 'respuesta-num';
          campo.type = 'text';
          campo.inputMode = 'numeric';
          campo.autocomplete = 'off';
          campo.setAttribute('aria-describedby', 'enunciado-actual');
          var comprobar = boton('Comprobar');
          var revisar = function () {
            var v = campo.value.replace(/\s+/g, '');
            if (!/^\d+$/.test(v)) {
              retro.className = 'retro retro-pista';
              retro.innerHTML = 'Escribe solo un número, sin letras ni signos. Por ejemplo: 25.';
              campo.focus();
              return;
            }
            corregir(parseInt(v, 10) === q.valor, function (ok, fin) {
              if (ok || fin) { campo.disabled = true; comprobar.disabled = true; }
              else { campo.select(); campo.focus(); }
            });
          };
          comprobar.addEventListener('click', revisar);
          campo.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); if (!comprobar.disabled) revisar(); } });
          fila.appendChild(etiqueta); fila.appendChild(campo); fila.appendChild(comprobar);
          tarjeta.appendChild(fila);
          setTimeout(function () { campo.focus(); }, 0);
        }
        tarjeta.appendChild(retro);
        tarjeta.appendChild(acciones);
        cajaPractica.appendChild(tarjeta);
        cajaPractica.scrollIntoView({ block: 'start', behavior: 'auto' });
      };

      var final = function () {
        var e = estadoTema();
        var gano = aciertos >= MINIMO;
        if (gano) { e.tema.medallas[nivel] = true; guardar(e.todo); }
        cajaPractica.innerHTML = '';
        var caja = el('div', 'resultado' + (gano ? ' resultado-ganado' : ''));
        if (gano) {
          var img = el('img', 'celebracion');
          img.src = datos.celebracion[nivel];
          img.alt = 'El leoncito de PlayMath celebra junto a la medalla ' + (nivel === 'oro' ? 'de oro' : nivel === 'plata' ? 'de plata' : 'de bronce');
          img.width = 440; img.height = 300;
          caja.appendChild(img);
        }
        caja.appendChild(el('h3', '', gano ? '¡Ganaste la medalla ' + (nivel === 'oro' ? 'de oro' : nivel === 'plata' ? 'de plata' : 'de bronce') + '!' : 'Obtuviste ' + aciertos + ' de ' + preguntas.length));
        caja.appendChild(el('p', '', gano
          ? 'Obtuviste ' + aciertos + ' de ' + preguntas.length + ' aciertos al primer intento. Tu medalla quedó guardada en este dispositivo.'
          : 'Necesitas ' + MINIMO + ' aciertos al primer intento para ganar la medalla. Repasa Aprende y vuelve a intentarlo: ¡tú puedes!'));
        var acc = el('div', 'botones');
        var otra = boton('Practicar otra vez', gano ? 'boton-secundario' : 'boton-principal');
        otra.addEventListener('click', function () { jugar(nivel); });
        acc.appendChild(otra);
        var k = ORDEN.indexOf(nivel);
        if (gano && k < 2) {
          var sig = boton('Ir al nivel ' + NIVELES[ORDEN[k + 1]]);
          sig.addEventListener('click', function () { jugar(ORDEN[k + 1]); });
          acc.insertBefore(sig, otra);
        }
        var volver = boton('Ver los niveles', 'boton-secundario');
        volver.addEventListener('click', function () { mostrarNiveles(); });
        acc.appendChild(volver);
        caja.appendChild(acc);
        cajaPractica.appendChild(caja);
        var primero = acc.querySelector('button');
        if (primero) primero.focus();
      };
      mostrar();
    };
    mostrarNiveles();
  }
})();
