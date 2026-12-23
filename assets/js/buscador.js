/* PlayMath · buscador de temas. Funciona dentro del navegador: lo que se escribe no se envía a ningún lugar. */
(function () {
  'use strict';
  var caja = document.getElementById('buscador');
  var nodo = document.getElementById('datos-buscador');
  if (!caja || !nodo) return;
  var VACIAS = ['de', 'del', 'la', 'las', 'el', 'los', 'al', 'a', 'y', 'o', 'en', 'un', 'una', 'que', 'se', 'si', 'con', 'por', 'para', 'como', 'es', 'lo'];

  // Iguala tildes, mayúsculas y letras que suenan igual (c/s/z, b/v, h muda, ll/y, qu/k, g/j).
  function sonido(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/qu(?=[ei])/g, 'k').replace(/c(?=[ei])/g, 's').replace(/ch/g, '#').replace(/c/g, 'k').replace(/#/g, 'ch')
      .replace(/z/g, 's').replace(/v/g, 'b').replace(/g(?=[ei])/g, 'j').replace(/ll/g, 'y').replace(/(^|[^c])h/g, '$1').replace(/([a-z])\1+/g, '$1');
  }
  function palabras(t) {
    var todas = sonido(t).split(' ').filter(Boolean);
    var utiles = todas.filter(function (p) { return VACIAS.indexOf(p) < 0; });
    return utiles.length ? utiles : todas;
  }
  function distancia(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var antes = [], i, j;
    for (j = 0; j <= b.length; j++) antes[j] = j;
    for (i = 1; i <= a.length; i++) {
      var fila = [i];
      for (j = 1; j <= b.length; j++) {
        fila[j] = Math.min(antes[j] + 1, fila[j - 1] + 1, antes[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      antes = fila;
    }
    return antes[b.length];
  }
  function parecido(q, p) {
    if (q === p) return 10;
    if (q.length >= 3 && p.indexOf(q) === 0) return 7;
    if (p.length >= 4 && q.indexOf(p) === 0 && q.length - p.length <= 2) return 6;
    var max = q.length >= 8 ? 2 : q.length >= 5 ? 1 : 0;
    if (!max) return 0;
    var d = distancia(q, p, max);
    return d <= max ? 5 - d : 0;
  }

  var temas = JSON.parse(nodo.textContent).map(function (t) {
    t.principal = palabras(t.t + ' ' + t.f);
    t.extra = palabras((t.p || []).join(' ') + ' ' + t.z);
    return t;
  });
  function buscar(texto) {
    var consulta = palabras(texto);
    if (!consulta.length) return [];
    return temas.map(function (t) {
      var total = 0;
      for (var i = 0; i < consulta.length; i++) {
        var mejor = 0;
        t.principal.forEach(function (p) { mejor = Math.max(mejor, parecido(consulta[i], p)); });
        t.extra.forEach(function (p) { mejor = Math.max(mejor, parecido(consulta[i], p)); });
        if (!mejor) return null;
        total += mejor;
      }
      return { t: t, puntos: total + (t.d ? 1 : 0) };
    }).filter(Boolean).sort(function (a, b) { return b.puntos - a.puntos; }).slice(0, 6).map(function (x) { return x.t; });
  }
  window.PlayMathBuscar = buscar;

  var campo = document.getElementById('buscar');
  var salida = document.getElementById('resultados-buscar');
  function pintar() {
    salida.innerHTML = '';
    if (campo.value.trim().length < 2) return;
    var r = buscar(campo.value);
    if (!r.length) {
      var p = document.createElement('p');
      p.textContent = 'No encontramos ese tema. Prueba con otra palabra.';
      salida.appendChild(p);
      return;
    }
    var ul = document.createElement('ul');
    ul.className = 'lista-temas';
    r.forEach(function (t) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'tema tema-enlace' + (t.d ? '' : ' tema-pronto');
      a.href = t.u;
      [['titulo-playmath', t.t], ['nombre-formal', t.f + ' · ' + t.z], ['etiqueta ' + (t.d ? 'etiqueta-disponible' : 'etiqueta-pronto'), t.d ? 'Disponible' : 'Próximamente']].forEach(function (x) {
        var s = document.createElement('span');
        s.className = x[0];
        s.textContent = x[1];
        a.appendChild(s);
      });
      li.appendChild(a);
      ul.appendChild(li);
    });
    salida.appendChild(ul);
  }
  campo.addEventListener('input', pintar);
  caja.hidden = false;
  if (campo.value) pintar();
})();
