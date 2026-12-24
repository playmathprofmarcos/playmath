// Formato de las expresiones matemáticas.
// En los temas se escribe: 2^{3} (exponente), √{49} (raíz cuadrada) y ∛{125} (raíz cúbica).
import crypto from 'node:crypto';

const RAIZ = /([√∛])\{((?:[^{}]|\^\{[^{}]*\})*)\}/g;
const T = '(?:[√∛]\\{(?:[^{}]|\\^\\{[^{}]*\\})*\\}|\\^\\{[^{}]*\\}|[\\d+×÷−()\\[\\]{} \\u00a0])';
const CADENA = new RegExp(`(?:[√∛]\\{(?:[^{}]|\\^\\{[^{}]*\\})*\\}|[\\d(\\[{])${T}*(?:= *${T}+)+`, 'g');

const miles = (s) => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=m\b)/g, '$1\u00a0');
const exponentes = (s) => s.replace(/\^\{([^{}]*)\}/g, '<sup><span class="sr-only"> elevado a </span>$1</sup>');
const convertir = (s) => exponentes(miles(s).replace(RAIZ, (_, signo, dentro) =>
  `<span class="raiz"><span class="sr-only">raíz ${signo === '∛' ? 'cúbica' : 'cuadrada'} de </span>${signo === '∛' ? '<span class="raiz-indice" aria-hidden="true">3</span>' : ''}<svg class="raiz-signo" viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12 L3 10.5 L7 19 L12 0.8"/></svg><span class="radicando">${exponentes(dentro)}</span></span>`));

// Igualdades: cada tramo («20 − 5», «= 15») se mantiene en una sola línea; solo se corta antes de «=».
export function nwEcuaciones(txt) {
  return txt.replace(/[\d(\[{][\d +×÷−()\[\]{}]*(?:= *[\d(\[{][\d +×÷−()\[\]{}]*)+/g, (m) => {
    const fin = m.match(/\s*$/)[0];
    const partes = m.trimEnd().split('=').map((x) => x.trim());
    return partes.map((x, k) => `<span class="nw">${k ? '= ' : ''}${x}</span>`).join(' ') + fin;
  });
}

// Convierte las marcas de un texto (con o sin etiquetas HTML) en exponentes y raíces.
export function mat(html) {
  if (typeof html !== 'string' || !/\^\{|[√∛]\{/.test(html)) return html;
  let enExpr = false;
  return html.split(/(<[^>]+>)/).map((parte) => {
    if (parte.startsWith('<')) { enExpr = /class="expr/.test(parte); return parte; }
    // Fuera de los recuadros, «3 × 8» no se corta entre dos líneas.
    if (!enExpr) parte = parte.replace(/([\d)}]) ([×÷−+]) (?=[\d(√∛])/g, '$1\u00a0$2\u00a0');
    let salida = '', ultimo = 0;
    for (const m of parte.matchAll(CADENA)) {
      const fin = m[0].match(/\s*$/)[0];
      salida += convertir(parte.slice(ultimo, m.index))
        + m[0].trimEnd().split('=').map((x, k) => `<span class="nw">${k ? '= ' : ''}${convertir(x.trim())}</span>`).join(' ') + fin;
      ultimo = m.index + m[0].length;
    }
    return salida + convertir(parte.slice(ultimo));
  }).join('');
}

const SUPER = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const plano = (s) => typeof s === 'string' ? s.replace(/\^\{(\d+)\}/g, (_, e) => [...e].map((d) => SUPER[d]).join('')) : s;
const texto = (s) => { const m = mat(s); return m === s && typeof s === 'string' ? nwEcuaciones(s) : m; };

// Deja una pregunta lista para la página: sin los datos de verificación y con la matemática formateada.
export function prepararPregunta({ expr, otras, ...q }, figuras = {}) {
  const r = { ...q, enunciado: mat(q.enunciado), pista: texto(q.pista), solucion: texto(q.solucion) };
  if (q.opciones) r.opciones = q.opciones.map(mat);
  if (q.pasos) r.pasos = q.pasos.map(mat);
  if (q.plantilla) r.plantilla = q.plantilla.split('{?}').map(mat).join('{?}');
  if (q.pares) r.pares = q.pares.map(([a, b]) => [mat(a), b]);
  if (q.numeros) r.numeros = q.numeros.map(plano);
  if (q.fallos) r.fallos = Object.fromEntries(Object.entries(q.fallos).map(([k, v]) => [k, texto(v)]));
  if (q.figura) {
    if (!figuras[q.figura]) throw new Error('Figura no encontrada: ' + q.figura);
    r.figura = figuras[q.figura];
  }
  return r;
}
export const prepararNiveles = (practica, figuras) =>
  Object.fromEntries(Object.entries(practica).map(([k, v]) => [k, v.map((q) => prepararPregunta(q, figuras))]));

// Niveles con código: el contenido se publica cifrado (AES-256-GCM) y solo se abre con el código de la unidad.
export const ITERACIONES = 250000;
export const normalizarCodigo = (c) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');
export function cifrar(objeto, codigo) {
  const claro = Buffer.from(JSON.stringify(objeto), 'utf8');
  const cod = normalizarCodigo(codigo);
  // Sal e IV dependen del contenido y del código: el mismo contenido da siempre el mismo archivo.
  const h = crypto.createHmac('sha512', cod).update(claro).digest();
  const sal = h.subarray(0, 16), iv = h.subarray(16, 28);
  const clave = crypto.pbkdf2Sync(cod, sal, ITERACIONES, 32, 'sha256');
  const c = crypto.createCipheriv('aes-256-gcm', clave, iv);
  const datos = Buffer.concat([c.update(claro), c.final(), c.getAuthTag()]);
  return { iteraciones: ITERACIONES, sal: sal.toString('base64'), iv: iv.toString('base64'), datos: datos.toString('base64') };
}

// Problema con enunciado: Leemos, Analizamos, Resolvemos y Argumentamos, en breve.
// Con video, el video va primero y los pasos quedan en un desplegable.
// analisis: cuadro con las partes y su operación, sin resolver; cadena: líneas de la resolución; video: nombre del archivo en assets/video.
export function problema({ n, enunciado, resaltado, figura = '', analisis, expresion, cadena, respuesta, video }) {
  const m = (c, titulo, cuerpo) => `<div class="momento momento-${c}"><h5>${titulo}</h5>${cuerpo}</div>`;
  const pasos = `${m('leer', 'Leemos', `<p>Resaltamos lo que indica una operación:</p><p class="resaltado">${resaltado}</p>`)}
  ${m('analizar', 'Analizamos', `<p>${analisis.titulo}</p>
  <div class="gasto"><p class="gasto-titulo">${analisis.nombre} <span>(${analisis.partes})</span></p><ul>${analisis.lista.map(([a, b]) => `<li><span>${a}</span> <strong>${b}</strong></li>`).join('')}</ul></div>
  <p>Expresamos la operación:</p><p class="planteo"><span>${analisis.dato}</span> <strong>${analisis.planteo}</strong></p>
  <p>Nos queda la operación:</p><p><span class="expr-bloque">${expresion}</span></p>`)}
  ${m('resolver', 'Resolvemos', `<div class="cadena">${cadena.map((l, i) => `<div>${i ? '= ' : ''}${i === cadena.length - 1 ? `<span class="valor-final">${l}</span>` : l}</div>`).join('')}</div>`)}
  ${m('argumentar', 'Argumentamos', `<p>${respuesta}</p>`)}`;
  return `<article class="ejemplo ejemplo-problema">
  <h4>Ejemplo ${n}</h4>
  <p>${enunciado}</p>
  ${figura}
  ${video ? `<div class="video-ejemplo"><p><strong>Mira cómo se resuelve</strong></p><video controls playsinline preload="none" poster="../../../assets/video/${video}.jpg" src="../../../assets/video/${video}.mp4" aria-label="Video del ejemplo ${n}, paso a paso"></video></div>` : ''}
  ${video ? `<details class="pasos-escritos"><summary>Ver los pasos escritos</summary>${pasos}</details>` : pasos}
</article>`;
}

// Problema directo: la expresión, las operaciones y la respuesta.
export function directo({ n, enunciado, figura = '', cadena, respuesta }) {
  return `<article class="ejemplo ejemplo-problema">
  <h4>Ejemplo ${n}</h4>
  <p>${enunciado}</p>
  ${figura}
  <div class="cadena">${cadena.map((l, i) => `<div>${i ? '= ' : ''}${l}</div>`).join('')}</div>
  <p class="respuesta"><strong>Respuesta:</strong> ${respuesta}</p>
</article>`;
}
