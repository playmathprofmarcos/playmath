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
  var TIPOS = { opcion: 'Elige la respuesta', numero: 'Resuelve', completar: 'Completa', aparear: 'Une con su resultado', ordenar: 'Ordena los pasos', vf: 'Verdadero o falso', error: 'Encuentra el error', parentesis: 'Pon el paréntesis' };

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
        b.innerHTML = op;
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
    // Niveles con código: vienen cifrados y se abren en el propio dispositivo con el código de la unidad.
    var CLAVE_CODIGOS = 'playmath.codigos.v1';
    var bloqueado = function (nivel) { return !datos.practica[nivel]; };
    var leerCodigos = function () {
      try { return JSON.parse(window.localStorage.getItem(CLAVE_CODIGOS) || '{}') || {}; } catch (e) { return {}; }
    };
    var bytes = function (b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); };
    var abrirNiveles = function (codigo) {
      var c = datos.conCodigo.cifrado;
      var limpio = codigo.toUpperCase().replace(/[^A-Z0-9]/g, '');
      return window.crypto.subtle.importKey('raw', new TextEncoder().encode(limpio), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return window.crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(c.sal), iterations: c.iteraciones }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (clave) {
        return window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(c.iv) }, clave, bytes(c.datos));
      }).then(function (claro) {
        var niveles = JSON.parse(new TextDecoder().decode(claro));
        Object.keys(niveles).forEach(function (k) { datos.practica[k] = niveles[k]; });
        try {
          var g = leerCodigos();
          g[datos.conCodigo.unidad] = limpio;
          window.localStorage.setItem(CLAVE_CODIGOS, JSON.stringify(g));
        } catch (e) { /* sin almacenamiento: el código vale solo para esta visita */ }
      });
    };
    var pedirCodigo = function (nivel) {
      cajaPractica.innerHTML = '';
      var caja = el('form', 'pregunta-caja codigo-caja');
      caja.noValidate = true;
      var titulo = el('h3', '', 'Abre los niveles Plata y Oro');
      caja.appendChild(titulo);
      caja.appendChild(el('p', '', 'Escribe el código que recibiste al hacer el pago de colaboración. Quedará guardado solo en este dispositivo.'));
      var fila = el('div', 'fila-respuesta');
      var etiqueta = el('label', '', 'Tu código');
      etiqueta.setAttribute('for', 'codigo-unidad');
      var campo = el('input');
      campo.id = 'codigo-unidad'; campo.type = 'text'; campo.autocomplete = 'off'; campo.spellcheck = false;
      campo.setAttribute('autocapitalize', 'characters');
      var abrir = boton('Abrir'); abrir.type = 'submit';
      fila.appendChild(etiqueta); fila.appendChild(campo); fila.appendChild(abrir);
      caja.appendChild(fila);
      var retro = el('div', 'retro'); retro.setAttribute('aria-live', 'polite');
      caja.appendChild(retro);
      var acc = el('div', 'botones');
      var info = el('a', 'boton boton-secundario', 'Cómo obtener el código'); info.href = datos.conCodigo.info;
      var volver = boton('Ver los niveles', 'boton-secundario');
      volver.addEventListener('click', function () { mostrarNiveles(); });
      acc.appendChild(info); acc.appendChild(volver);
      caja.appendChild(acc);
      caja.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!campo.value.trim()) { retro.className = 'retro retro-pista'; retro.textContent = 'Escribe tu código para continuar.'; campo.focus(); return; }
        if (!window.crypto || !window.crypto.subtle) { retro.className = 'retro retro-mal'; retro.textContent = 'Este navegador es muy antiguo y no puede abrir los niveles. Prueba con otro navegador o actualízalo.'; return; }
        abrir.disabled = true;
        retro.className = 'retro retro-pista'; retro.textContent = 'Comprobando el código…';
        abrirNiveles(campo.value).then(function () { jugar(nivel); }, function () {
          abrir.disabled = false;
          retro.className = 'retro retro-mal';
          retro.textContent = 'Ese código no es correcto. Revisa que esté completo y vuelve a intentarlo.';
          campo.select(); campo.focus();
        });
      });
      cajaPractica.appendChild(caja);
      campo.focus();
    };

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
        if (bloqueado(nivel)) {
          tarjeta.classList.add('nivel-bloqueado');
          tarjeta.appendChild(el('p', 'nivel-estado', 'Se abre con código'));
          var c = boton('Tengo un código', 'boton-secundario');
          c.addEventListener('click', function () { pedirCodigo(nivel); });
          tarjeta.appendChild(c);
          grid.appendChild(tarjeta);
          return;
        }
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
        tarjeta.appendChild(el('p', 'pregunta-tipo', TIPOS[q.tipo] || 'Resuelve'));
        var enun = el('p', 'pregunta-enunciado', q.enunciado);
        enun.id = 'enunciado-actual';
        tarjeta.appendChild(enun);
        if (q.figura) tarjeta.appendChild(el('div', 'figura figura-pregunta', q.figura));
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
        var corregir = function (ok, marcar, respuesta) {
          if (ok) {
            retro.className = 'retro retro-bien';
            retro.innerHTML = '<strong>' + (intento === 1 ? '¡Correcto!' : '¡Bien! Lo lograste con la pista.') + '</strong> ' + q.solucion;
            if (marcar) marcar(true);
            terminar(true);
          } else if (intento === 1) {
            intento = 2;
            retro.className = 'retro retro-pista';
            var fallo = q.fallos && q.fallos[respuesta];
            retro.innerHTML = '<strong>Casi.</strong> ' + (fallo ? fallo + ' ' : '') + 'Pista: ' + q.pista + ' Inténtalo otra vez.';
            if (marcar) marcar(false);
          } else {
            retro.className = 'retro retro-mal';
            retro.innerHTML = '<strong>Revisa la solución:</strong> ' + q.solucion;
            if (marcar) marcar(false, true);
            terminar(false);
          }
        };
        var aviso = function (texto) {
          retro.className = 'retro retro-pista';
          retro.innerHTML = texto;
        };
        // Botones de respuesta (opción múltiple, verdadero o falso, encontrar el error)
        var botones = function (items, clase) {
          var lista = el('div', 'opciones' + (clase ? ' ' + clase : ''));
          items.forEach(function (op) {
            var b = el('button', 'boton-opcion');
            b.type = 'button';
            b.innerHTML = op.texto;
            b.dataset.ok = op.ok ? '1' : '0';
            b.addEventListener('click', function () {
              corregir(op.ok, function (ok, fin) {
                if (ok || fin) {
                  lista.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('bien'); });
                }
                if (!ok) { b.classList.add('mal'); b.disabled = true; }
              }, op.k);
            });
            lista.appendChild(b);
          });
          tarjeta.appendChild(lista);
        };
        // Campo para escribir un número (resolver y completar)
        var campoNumero = function (contenedor, etiquetaTexto, visible) {
          var campo = el('input');
          campo.id = 'respuesta-num';
          campo.type = 'text';
          campo.inputMode = 'numeric';
          campo.autocomplete = 'off';
          campo.setAttribute('aria-describedby', 'enunciado-actual');
          if (visible) {
            var etiqueta = el('label', '', etiquetaTexto);
            etiqueta.setAttribute('for', 'respuesta-num');
            contenedor.appendChild(etiqueta);
          } else {
            campo.setAttribute('aria-label', etiquetaTexto);
          }
          return campo;
        };
        var activarNumero = function (campo, comprobar) {
          var revisar = function () {
            var v = campo.value.replace(/\s+/g, '');
            if (!/^\d+$/.test(v)) {
              aviso('Escribe solo un número, sin letras ni signos. Por ejemplo: 25.');
              campo.focus();
              return;
            }
            corregir(parseInt(v, 10) === q.valor, function (ok, fin) {
              if (ok || fin) { campo.disabled = true; comprobar.disabled = true; }
              else { campo.select(); campo.focus(); }
            }, parseInt(v, 10));
          };
          comprobar.addEventListener('click', revisar);
          campo.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); if (!comprobar.disabled) revisar(); } });
          setTimeout(function () { campo.focus(); }, 0);
        };

        if (q.tipo === 'opcion') {
          botones(barajar(q.opciones.map(function (o, k) { return { texto: o, ok: k === 0, k: k }; })));
        } else if (q.tipo === 'vf') {
          botones([{ texto: 'Verdadero', ok: q.verdadero === true }, { texto: 'Falso', ok: q.verdadero === false }], 'opciones-dos');
        } else if (q.tipo === 'error') {
          botones(q.pasos.map(function (p, k) { return { texto: 'Paso ' + (k + 1) + ': ' + p, ok: k === q.mal }; }), 'opciones-pasos');
        } else if (q.tipo === 'completar') {
          var partes = q.plantilla.split('{?}');
          var linea = el('p', 'completar-linea');
          var campoC = campoNumero(null, q.exponente ? 'Exponente que falta' : 'Número que falta', false);
          campoC.className = 'hueco' + (q.exponente ? ' hueco-exponente' : '');
          linea.appendChild(el('span', '', partes[0]));
          linea.appendChild(campoC);
          if (partes[1]) linea.appendChild(el('span', '', partes[1]));
          tarjeta.appendChild(linea);
          var filaC = el('div', 'botones');
          var comprobarC = boton('Comprobar');
          filaC.appendChild(comprobarC);
          tarjeta.appendChild(filaC);
          activarNumero(campoC, comprobarC);
        } else if (q.tipo === 'aparear') {
          var valores = barajar(q.pares.map(function (p) { return p[1]; }));
          var selects = [];
          var tabla = el('div', 'aparear');
          q.pares.forEach(function (p, k) {
            var fila = el('div', 'aparear-fila');
            var exprA = el('span', 'expr', '');
            exprA.innerHTML = p[0];
            exprA.id = 'aparear-' + k;
            var sel = el('select');
            sel.setAttribute('aria-labelledby', 'aparear-' + k);
            sel.appendChild(new Option('Elige el resultado', ''));
            valores.forEach(function (v) { sel.appendChild(new Option(String(v), String(v))); });
            sel.addEventListener('change', function () { fila.classList.remove('bien', 'mal'); });
            fila.appendChild(exprA);
            fila.appendChild(el('span', 'aparear-flecha', '→'));
            fila.appendChild(sel);
            tabla.appendChild(fila);
            selects.push(sel);
          });
          tarjeta.appendChild(tabla);
          var filaA = el('div', 'botones');
          var comprobarA = boton('Comprobar');
          filaA.appendChild(comprobarA);
          tarjeta.appendChild(filaA);
          comprobarA.addEventListener('click', function () {
            if (selects.some(function (s) { return s.value === ''; })) { aviso('Elige un resultado para cada operación.'); return; }
            var bienes = selects.map(function (s, k) { return parseInt(s.value, 10) === q.pares[k][1]; });
            corregir(bienes.every(Boolean), function (ok, fin) {
              selects.forEach(function (s, k) {
                var f = s.parentNode;
                f.classList.remove('bien', 'mal');
                if (ok || fin) { s.value = String(q.pares[k][1]); s.disabled = true; f.classList.add('bien'); }
                else f.classList.add(bienes[k] ? 'bien' : 'mal');
              });
              if (ok || fin) comprobarA.disabled = true;
            });
          });
        } else if (q.tipo === 'ordenar') {
          var mezcla;
          do { mezcla = barajar(q.pasos.map(function (_, k) { return k; })); } while (mezcla.every(function (v, k) { return v === k; }));
          var elegidos = [];
          tarjeta.appendChild(el('p', 'ordenar-titulo', 'Pasos para tocar:'));
          var pool = el('div', 'opciones opciones-pasos');
          tarjeta.appendChild(pool);
          tarjeta.appendChild(el('p', 'ordenar-titulo', 'Tu orden:'));
          var orden = el('ol', 'ordenar-lista');
          tarjeta.appendChild(orden);
          var filaO = el('div', 'botones');
          var comprobarO = boton('Comprobar');
          var reiniciar = boton('Empezar de nuevo', 'boton-secundario');
          filaO.appendChild(comprobarO); filaO.appendChild(reiniciar);
          tarjeta.appendChild(filaO);
          var pintar = function () {
            pool.innerHTML = '';
            mezcla.forEach(function (k) {
              if (elegidos.indexOf(k) >= 0) return;
              var b = el('button', 'boton-opcion');
              b.type = 'button';
              b.innerHTML = q.pasos[k];
              b.addEventListener('click', function () { elegidos.push(k); pintar(); var sigB = pool.querySelector('button'); if (sigB) sigB.focus(); else comprobarO.focus(); });
              pool.appendChild(b);
            });
            if (!pool.children.length) pool.appendChild(el('p', 'ordenar-vacio', 'Ya ordenaste todos los pasos.'));
            orden.innerHTML = '';
            if (!elegidos.length) orden.appendChild(el('li', 'ordenar-vacio', 'Aún no eliges ningún paso.'));
            elegidos.forEach(function (k) { var li = el('li'); li.innerHTML = q.pasos[k]; orden.appendChild(li); });
          };
          reiniciar.addEventListener('click', function () { elegidos = []; pintar(); });
          comprobarO.addEventListener('click', function () {
            if (elegidos.length < q.pasos.length) { aviso('Toca todos los pasos antes de comprobar.'); return; }
            var okO = elegidos.every(function (v, k) { return v === k; });
            corregir(okO, function (ok, fin) {
              if (ok || fin) {
                elegidos = q.pasos.map(function (_, k) { return k; });
                pintar();
                orden.classList.add('bien');
                comprobarO.disabled = true; reiniciar.disabled = true;
                pool.innerHTML = '';
              } else { elegidos = []; pintar(); }
            });
          });
          pintar();
        } else if (q.tipo === 'parentesis') {
          var vista = el('p', 'completar-linea');
          vista.setAttribute('aria-live', 'polite');
          tarjeta.appendChild(vista);
          var filaP = el('div', 'parentesis-fila');
          var crear = function (texto, id) {
            var cont = el('label', 'parentesis-campo');
            cont.setAttribute('for', id);
            cont.appendChild(el('span', '', texto));
            var s = el('select');
            s.id = id;
            q.numeros.forEach(function (n, k) { s.appendChild(new Option(String(n), String(k))); });
            filaP.appendChild(cont);
            filaP.appendChild(s);
            return s;
          };
          var abre = crear('Abre el paréntesis antes del número', 'par-abre');
          var cierra = crear('Cierra el paréntesis después del número', 'par-cierra');
          tarjeta.appendChild(filaP);
          var dibujar = function () {
            var a = parseInt(abre.value, 10), c = parseInt(cierra.value, 10), t = '';
            q.numeros.forEach(function (n, k) {
              if (k > 0) t += ' ' + q.ops[k - 1] + ' ';
              if (k === a && a < c) t += '(';
              t += n;
              if (k === c && a < c) t += ')';
            });
            vista.textContent = t + ' = ' + q.objetivo;
          };
          abre.addEventListener('change', dibujar);
          cierra.addEventListener('change', dibujar);
          dibujar();
          var filaB = el('div', 'botones');
          var comprobarP = boton('Comprobar');
          filaB.appendChild(comprobarP);
          tarjeta.appendChild(filaB);
          comprobarP.addEventListener('click', function () {
            var a = parseInt(abre.value, 10), c = parseInt(cierra.value, 10);
            if (a >= c) { aviso('El paréntesis debe abrir antes del número donde se cierra.'); return; }
            if (a === 0 && c === q.numeros.length - 1) { aviso('Encierra solo una parte de la expresión, no toda.'); return; }
            var okP = q.correctas.some(function (p) { return p[0] === a && p[1] === c; });
            corregir(okP, function (ok, fin) {
              if (ok || fin) {
                abre.value = String(q.correctas[0][0]); cierra.value = String(q.correctas[0][1]); dibujar();
                abre.disabled = true; cierra.disabled = true; comprobarP.disabled = true;
              }
            });
          });
        } else {
          var fila = el('div', 'fila-respuesta');
          var campo = campoNumero(fila, 'Tu respuesta', true);
          var comprobar = boton('Comprobar');
          fila.appendChild(campo); fila.appendChild(comprobar);
          tarjeta.appendChild(fila);
          activarNumero(campo, comprobar);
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
          var prox = ORDEN[k + 1];
          var sig = boton((bloqueado(prox) ? 'Abrir el nivel ' : 'Ir al nivel ') + NIVELES[prox]);
          sig.addEventListener('click', function () { if (bloqueado(prox)) pedirCodigo(prox); else jugar(prox); });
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
    // Si ya se escribió el código en este dispositivo, los niveles se abren solos.
    var guardado = datos.conCodigo && leerCodigos()[datos.conCodigo.unidad];
    if (guardado && window.crypto && window.crypto.subtle) {
      abrirNiveles(guardado).then(function () { if (cajaPractica.querySelector('.niveles')) mostrarNiveles(); }, function () { /* el código cambió: se vuelve a pedir */ });
    }
  }
})();

/* Índice lateral (computadora): marca la parte que se está leyendo. */
(function () {
  'use strict';
  var indice = document.querySelector('.indice-lateral');
  if (!indice) return;
  var lista = indice.querySelector('.indice-lista');
  var enlaces = [].slice.call(indice.querySelectorAll('a[href^="#"]'));
  var destinos = enlaces.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var actual = null, pendiente = false;
  function marcar() {
    pendiente = false;
    if (!indice.offsetParent) return;
    var limite = 190, elegido = null;
    destinos.forEach(function (d, i) { if (d && d.getBoundingClientRect().top <= limite) elegido = enlaces[i]; });
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) elegido = enlaces[enlaces.length - 1];
    if (elegido === actual) return;
    if (actual) actual.removeAttribute('aria-current');
    if (elegido) {
      elegido.setAttribute('aria-current', 'location');
      // En pantallas bajas el índice se desplaza solo para que la parte actual quede a la vista.
      lista.scrollTop += elegido.getBoundingClientRect().top - lista.getBoundingClientRect().top - lista.clientHeight / 2;
    } else lista.scrollTop = 0;
    actual = elegido;
  }
  function pedir() { if (!pendiente) { pendiente = true; window.requestAnimationFrame(marcar); } }
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  marcar();
})();
